# Library compatibility

A shop sells digital gift cards. One click buys one £25 card. You're reviewing a small upgrade to Requests, the Python library the shop uses to talk to its supplier.

There's already a test for a garbled reply. It gives the library four bytes, `oops`, where the supplier should have sent a JSON document with the card code. The test checks that the program can catch the error as a JSON decoding error. It passes with both versions.

Would you ship the upgrade on the strength of that test?

## Count the purchases

Here's the shop's recovery code in plain English. Python tries the handlers in order and runs the **first** one that matches. The extra attempt has no further retries.

```text
Send the request and decode the reply.
    On a general Requests error → send the request once more.
    On a JSON decoding error    → stop and keep the reply for investigation.
```

In the old version, only the JSON decoding handler matches the error from `oops`. In the new one, the same error also belongs to the general Requests family. The shop sets the text encoding to UTF-8 in both versions.

In this invented shop, the supplier issues a fresh card for every purchase request it receives, even an exact repeat. It issues the first card and returns a success status with the unreadable body. If a second request comes through, it issues a second card and returns a readable code.

**How many cards has the shop bought in each version? How many codes can it show the customer?**

The old version skips the general handler and stops in the decoding handler. The shop has paid £25 and has **no readable code**. Someone needs to recover it.

The new version takes the first branch. The shop has paid £50 and can show **one code**. As far as the checkout screen can tell, everything worked.

The test still passes because the decoding handler could catch the error in isolation. In the shop's program it never gets the chance. **Behavioral compatibility** includes what the caller does after an error, even when the call itself looks identical.

## The four bytes that mattered

The handler change is real. A local experiment constructed a response with status 429 and called the library's JSON decoder. It kept the handler order fixed. These were the first matches.

| Body | Text encoding | Requests 2.26.0 | Requests 2.27.0 |
|---|---|---|---|
| `oops` | UTF-8 | JSON decoder | Requests |
| `oops` | Unset | JSON decoder | JSON decoder |
| `bad` | Unset | JSON decoder | Requests |

Why does one fewer letter matter? With no encoding set and more than three bytes, the newer release could guess the encoding and decode `oops` along a different path. That path let the original error escape unchanged. The shorter body went through the code that gave the error its second category.

A test suite using only the middle row would have cleared the upgrade. The experiment made no network requests. The extra purchase follows from the shop's recovery code.

## What I'd put in the upgrade test

I'd replace the supplier with a fake that counts requests and returns a malformed success reply. I'd also try losing the reply altogether. Moving the decoding handler first fixes the malformed case, but a lost reply can still trigger the general handler. Staying on the older version buys time to fix that problem.

The same client also looks up card prices. It's safe to refresh a price once when the supplier permits it. The shop needs a different answer for purchases. I'd have the client keep the request reference chosen before sending, the status if one arrived and whether it could read the body. Each caller then owns a little more recovery code.

- For a price lookup, allow one refresh. Check for **two requests** when the first reply is garbled and refresh is allowed. A rate limit may require waiting.
- For a purchase, check for **one request** in both failure cases. Use the reference to trace the original purchase with the supplier. If the result is still unknown, keep it open for investigation.

If the supplier later guarantees that repeating the same purchase reference returns the original card, a retry under that guarantee could recover the missing code. Keep counting requests and add a check that only one card was issued.

## Optional · A usable reply with a warning

A product importer can load a price list with an unknown field and warn the operator. An editor must stop on the same field so a typo can't slip through. What should their shared decoder return?

Give both callers the usable data and the field warning. A single success flag loses one of those facts. Test a genuinely unreadable file too. Neither caller should proceed without usable data.

---

*Sources.* The [released-package tests](../../../research/review/interfaces.md#results-from-released-packages) used Python 3.12.12 and two JSON decoders. The [decoding paths](../../../research/investigations/dependencies.md#a-second-path-through-the-same-public-call) explain the different matches. The examples assume no custom decoding callbacks. The shop is fictional. [Kubernetes validation modes](../../../research/investigations/dependencies.md#where-sharing-stops) inspired the importer exercise.

[Software Architecture and Design](README.md) · [Full sequence · Asynchronous handoffs →](asynchronous-handoffs.md)
