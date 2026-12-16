# Webhook acknowledgments · Who has the last copy?

The payment provider calls your service when a deposit settles. That incoming HTTP request is a **webhook**. Bea's €40 arrives after another customer has already secured the room. The desk owes a refund. A successful response lets this provider stop sending the event. Without one it retries for a limited time.

The endpoint has verified the sender and matched the account, payment and amount. Assume a restart destroys memory and preserves committed database records.

## Put the success response somewhere

A worker can take minutes to arrange a refund. The provider waits two seconds. Pick the earliest point where you'd return success. Then unplug the server immediately after that response reaches the provider.

1. The endpoint puts the event on an in-memory queue.
2. The database records the event identifier as “seen.”
3. One database transaction saves the verified event and a pending review that a restarted worker can find.
4. The provider has accepted the refund and the desk has saved its reference.

## Inspect the restart

At the first point, both sides can now have zero work queued. Bea still needs €40. At the second, a repeated event might even be suppressed as a duplicate while no worker has the information or instruction needed to act.

I'd reply at the third point. Keep the data needed to recover the decision, including who owes what to whom. A worker scans outstanding reviews after restart. It checks for an earlier credit or dispute before recording a refund to send. Keep the case open through settlement or an agreed remedy. If the database reply disappears, withhold success until you can verify the commit. A retry that finds the durable review can receive success even while the refund is pending. Compare the desk’s open deposits with the provider’s records independently, because delivery attempts eventually end.

Waiting until the fourth point can also preserve the work. But the sender may already have retried while the first worker was busy. The earlier reply buys time at the cost of a durable queue and someone watching its oldest case.

**Lose just the response.** Now the same event arrives twice. A unique event identifier recorded with the pending work admits one review for that delivery stream. Two distinct events can still describe the same settlement. Give the refund its own stable identity tied to the obligation, and prevent two reviewers from creating it twice. Two legitimate partial refunds against one payment need different identities. A worker crashing after sending one still faces an [uncertain remote result](partial-failure-and-timeouts.md).

**Reverse the order.** A refund completion arrives before a delayed copy of the deposit event. A worker that treats the last arrival as the latest state reopens a settled debt. Match both records to the obligation and check its current status before authorizing any new payment.

## Could we just refresh the guest list?

At 08:55 the room is empty. At 09:00 it's empty again. In one history nothing happened. In another the desk confirmed a guest at 08:56 and canceled at 08:59.

Which subscriber can recover by fetching the complete 09:00 schedule? A current guest list can, if it drops deleted entries and preserves changes arriving during the refresh. An auditor promised a record of each decision needs zero entries in one history and two in the other. Recover those transitions from a journal or report a gap. The empty room supplies no evidence that the two decisions ever happened.

*Evidence.* The service contract and example are fictional. [Mail and webhook receipts](../../../research/investigations/uncertain.md#who-may-discard-the-last-copy) explain the handoff. [Rebuilding a mirror](../../../research/investigations/recovery.md#is-reconstructing-today-enough) tests the limit of refreshing current state.

[Distributed Systems](README.md) · [Next, what does saving a queue position guarantee? →](broker-delivery.md)
