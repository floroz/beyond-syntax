# Asynchronous handoffs

You've just uploaded your last tax document to your accountant's portal. The file appears in the list. The spinner on *Save* keeps turning.

In this invented portal the upload is complete. The web request is waiting for an email company to accept a short receipt confirming the upload. The accountant can already open the file.

Could the portal let you close the tab sooner?

## What would survive a restart?

The portal wants to show *Saved* within 50 milliseconds of receiving the whole file. Once it does, the file must survive a restart. The portal also owes you a receipt. It must keep trying until the email provider accepts the message or a member of staff takes over the unresolved case.

Imagine saving the file, replying to the browser and then adding the email to a list in memory. Stop the program just after it replies. On restart the accountant still has your file. Who knows to send your receipt?

I'd save the file and a pending email record together in **one transaction**. That means both survive a restart or neither does. The record contains the recipient, the exact message and a unique mail identifier. A separate upload reference lets the browser check on the file if the connection breaks.

Now there are two reasonable places to put the wait.

- A **synchronous** handler saves both records, calls the provider, records acceptance and then replies to the browser.
- With an **asynchronous handoff**, the handler replies once both records are safe. A worker picks up the pending record and does the rest. It can run in the same program.

Either way, on restart the program looks for unfinished records. Only one sender works on each record at a time.

## Stop the program mid-send

Two files arrive 200 ms apart. Saving each file and its email record takes 10 ms. The provider takes another 100 ms. The worker starts immediately. Ignore the time it takes to mark a record complete and reply, but keep those steps in order.

| Time | What happens in both designs |
|---:|---|
| 0 ms | The payslip arrives. |
| 10 ms | The portal saves the payslip and starts sending its receipt. |
| 110 ms | The provider accepts the receipt. The portal records acceptance. |
| 200 ms | A donation statement arrives. |
| 210 ms | The portal saves the statement and starts sending its receipt. |
| 310 ms | The provider accepts the second receipt. The program stops before recording that fact. |

**How many times did the browser see *Saved* in each design? How many pending records will the portal find when it restarts?**

The synchronous handler replied once, at 110 ms. The second connection broke before the reply. The worker design got both replies out, at 10 ms and 210 ms. Both files are safe in either design. Neither design has increased the number of receipts the sender can handle per second.

Both versions find **one pending receipt**. The provider has already accepted two. The portal only has proof of one.

Now stop the program just before it sends the second receipt. On restart the portal sees exactly the same pending record. This time the provider has accepted only one message. Skipping the pending record loses a receipt in one history. Sending it again risks a duplicate in the other.

## When is another attempt safe?

Suppose the provider remembers completed requests for 24 hours. An identical request with the same mail identifier gets the original acceptance back. The program restarts at 500 ms and repeats the outstanding request. At 600 ms the portal can mark it complete in either history. There have been two distinct acceptances.

After the 24 hours, that protection may be gone. If a duplicate matters, stop automatic retries and have someone check the provider's records. Even a confirmed acceptance only means the provider has taken responsibility for the message. It might still bounce.

## Would you keep the worker?

I'd use it for the 50 ms target. It saves 100 ms on the first reply. It does nothing to speed up the provider. Give the worker a 400 ms delay before it picks up the payslip receipt and the browser still sees *Saved* at 10 ms. Acceptance moves to **510 ms**. Watch how long the oldest receipt has been waiting and who will handle stuck ones.

Suppose every successful reply now has to include the provider's message ID. The browser has to wait for acceptance even if a worker does the sending. I'd try the direct call again for simplicity. With these timings either design needs a longer deadline. If the call times out, show the file as saved and the receipt as unconfirmed.

---

*Sources.* The files and [worked timings](../../../research/extensions/architecture.md#direct-or-deferred-mail) are illustrative. In [20 local restart trials](../../../research/extensions/architecture.md#restart-check) with a simulated provider, only deferred callers got the second reply before exit. The simulation remembered identifiers indefinitely. [Resend documents a 24-hour window](../../../research/extensions/architecture.md#reading-notes). [CSNET's mail investigation](../../../research/investigations/uncertain.md#who-may-discard-the-last-copy) describes real duplicates when acceptance was uncertain.

[Software Architecture and Design](README.md) · [Full sequence · Process and service boundaries →](service-boundaries.md)
