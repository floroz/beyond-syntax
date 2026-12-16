# Library compatibility

One click at checkout should buy one £25 gift card. You're reviewing an upgrade from Requests 2.26.0 to 2.27.0, two releases of the Python library the shop uses to talk to its supplier.

Both versions pass the shop's test. Give the library four bytes, `oops`, where it expects a JSON document containing a card code. Check that the program can catch the error as a JSON decoding error.

What else would you want to see before shipping?

## Look over the supplier's shoulder

The shop sets the text encoding to UTF-8. Its JSON handler names the error class of whichever decoder Requests uses. Here's the recovery code in plain English. Python tries the handlers in order and runs the **first** one that matches.

```text
Send the request and decode the reply.
    On a general Requests error → send the request once more.
    On a JSON decoding error    → stop and keep the reply for investigation.
```

The supplier issues a fresh card for every purchase request, even an exact repeat. For this test, a fake supplier issues the first card and returns a success status with the unreadable body. If asked again, it issues another card and sends a readable code. The shop allows at most one retry.

For this UTF-8 reply, give the 2.26.0 error one label, *JSON decoding error*. The 2.27.0 error carries **both** labels, *JSON decoding error* and *general Requests error*.

**Choose an observation to add to the test.** Would you count requests sent, cards issued or codes visible at checkout? Trace one click per version down the handlers. Predict all three counts and the bill. Could your chosen count look right while the shop overpays?

<details>
<summary>Interactive experience · Trace one click into the supplier's books</summary>

Start with the two passing tests beside the ordered handlers. Pin the reader's chosen counter. Run one checkout per version with UTF-8 `oops`. Follow each request to the supplier, then step the returning error down the handler list until the first match. Leave any unvisited handler marked *Skipped*. Let the reader inspect which error categories would match in isolation.

Open the supplier's ledger next to checkout. Each issuance adds a card and £25. Each readable reply adds a visible code. Keep all three counts beside the chosen observation. Reset both ledgers for a replay.

Use the two sets of error labels above in a local browser simulation. The successful responses, shop and supplier are fictional. No Python package runs and no purchase leaves the page.

</details>

With 2.26.0, the general handler lets the error pass. The decoding handler stops the purchase after one request. The shop owes **£25 for one card** and has no readable code. Someone needs to recover it.

With 2.27.0, the general handler runs first. The second request succeeds. The shop owes **£50 for two cards** and can show one code. Checkout looks perfectly healthy.

The original test asked whether the decoding handler *could* catch the error. It still can. It never gets a turn in the upgraded checkout. **Behavioral compatibility** includes what the caller does after an error, even when the call itself looks identical.

## The four bytes that mattered

The error classifications come from offline tests with constructed responses. Each had status 429, meaning too many requests. The fictional shop gets a success status. Both examples go straight to decoding the body. These are the first handlers observed in the shop's order.

| Body | Text encoding | Requests 2.26.0 | Requests 2.27.0 |
|---|---|---|---|
| `oops` | UTF-8 | JSON error | General Requests error |
| `oops` | Unset | JSON error | JSON error |
| `bad` | Unset | JSON error | General Requests error |

Imagine the test only used the middle row. Even a check of the first handler would have missed the change. With the encoding unset and more than three bytes, the newer release could guess the encoding and decode `oops` along a path that let the original error escape unchanged. The shorter body went through the code that gave the error its second category.

## Who should authorize another request?

A reviewer proposes moving the decoding handler first. Try the upgraded checkout with that edit. Then let the supplier issue the first card and lose the reply entirely. The shop sees a general Requests error with no body to decode.

The same client also looks up prices. Lose the first price reply too. A lookup issues no card and the supplier permits one immediate refresh. **Would you let the client retry both operations?** Set a limit for each caller and decide what the fake supplier should count in each case.

<details>
<summary>Interactive experience · Lose the reply after the sale</summary>

Start each trial with empty ledgers. Swap the handlers and replay the garbled success. Then cut the return path just after the first issuance. Follow the surviving evidence to the handler that acts. Keep the supplier's record visible even when checkout receives nothing.

Give the caller control of retries after either error. Lose the first price reply too. Choose *Try once more* or *Hold for investigation* separately for prices and purchases. Finally enable a supplier guarantee that repeats of the same purchase reference return the original card. Retry with that reference and compare request and issuance counts. Use fixed responses in the browser, with a readable second reply and no card issuance for a price lookup.

</details>

Putting the decoding handler first stops the extra purchase for `oops`. Lose the reply and the general handler still sends a second request. Staying on the older version leaves that risk too.

I'd have the client keep the reference chosen before sending, the status if one arrived and whether it could read the body. That gives each caller a little more recovery code. For a failed price lookup I'd allow the permitted refresh and expect **two requests**. A rate limit may require waiting. For either purchase failure I'd expect **one request** and use the reference to trace the sale. Keep the case open until someone can account for the card.

Now the supplier guarantees that repeating the same reference returns the original card. Try the lost purchase reply again. **Which test count would you keep at one?**

I'd retry with the same reference to recover the code and check for **two requests and one issuance**. Counting only the requests would miss the very guarantee that made the retry safe.

---

*Sources.* The [released-package tests](../../../../research/review/interfaces.md#results-from-released-packages) used Python 3.12.12 and two JSON decoders. The [decoding paths](../../../../research/investigations/dependencies.md#a-second-path-through-the-same-public-call) explain the different matches. The examples assume no custom decoding callbacks. The shop is fictional.

[Software Architecture and Design](../README.md) · [Full sequence · Asynchronous handoffs →](../asynchronous-handoffs/lesson.md)
