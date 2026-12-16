# Shared library compatibility · Why did an upgrade send a second request?

Your team maintains a client for two operations. Preview reads a calendar. Booking can reserve a room. Both return a status code and a body that should contain JSON. The client calls a library to decode the body.

The preview team wants one automatic refresh after a bad reply. The booking team has no promise that repeating a request is safe. A reservation could already exist even if its confirmation is unreadable.

## Review this upgrade

In this invented client, an error can belong to more than one category. The first matching handler wins. Neither handler runs again on a second failure.

```text
try to read the response as JSON
on a general library error     → send the request once more
on a JSON decoding error       → stop and keep the status for investigation
```

In the old version a malformed body raises a decoding error. In the proposed version it raises an error that belongs to **both** categories. A test checks that a decoding handler can still catch it. That test passes.

Predict the number of outgoing booking requests in each version when the first reply is malformed. Choose what to change before shipping. You can reorder the handlers, move the retry decision to each caller, or keep the old version. Decide what your upgrade test should observe.

## Follow the first match

The old version skips the general handler and stops after one request. The new one enters the first handler and sends a second request. The decoding handler would still work if execution ever reached it. **Behavioral compatibility** asks whether the caller can still rely on the same outcome, including what happens after an error.

A real experiment kept the handler order fixed and changed which one ran. With a constructed status 429 response, explicit UTF-8 encoding and the body `oops`, Requests 2.26.0 reached the parser handler first. Requests 2.27.0 reached the general Requests handler first. Leave the encoding unset and the same four bytes reached the parser handler in **both** releases. The newer version had another decoding path. A test of that path alone would miss the change. The experiment made no network requests. The extra send follows from the recovery code above. If the first send booked the room, the second might return a conflict with that very booking. Showing only the conflict could send the customer away from a room they own.

Putting the decoding handler first restores the old outcome for this input. It's a small repair if both callers should stop. Pinning the old version also buys time, but leaves the next upgrade facing the same question. Neither gives preview its refresh while protecting booking from repetition on other failures.

I'd have the shared client preserve the status when one arrived, a reference chosen before sending and whether decoding succeeded. For this simple decoder there are no custom callbacks. An unreadable reply can then lead to two different decisions.

- **Preview** can repeat the read once if the service permits it. A rate limit may require waiting.
- **Booking** keeps the reference and checks the recorded outcome. If nobody can establish it, report uncertainty and arrange follow-up. Don't silently convert a decoding failure into a decline.

This costs each caller a recovery decision. Test a malformed success reply with a fake sender that records every call. With refresh allowed, expect two preview sends and one booking send. Also test a lost reply. There may be no status to preserve.

## One more field appears

An importer and an interactive editor share a decoder. It can return a usable object even when it finds an unknown field. The editor must reject typos. The importer must keep loading older files with a warning. Is a single success flag enough?

Both need to know about the field. Only the importer can continue with the object. Return the usable value and the diagnostic together, and test that a truly unreadable file stops both. If the two clients later adopt the same rejection rule, that rule can move into a shared operation too.

*Evidence.* [Released package tests](../../../research/review/interfaces.md#results-from-released-packages) establish the historical handler behavior. The invented importer exercise draws on [Kubernetes validation modes](../../../research/investigations/dependencies.md#where-sharing-stops).

[Software Architecture and Design](README.md) · [Next, can the email wait? →](asynchronous-handoffs.md)
