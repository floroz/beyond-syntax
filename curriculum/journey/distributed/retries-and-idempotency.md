# Retries and idempotency

A donor gives £12 to the winter shelter and £12 to the food pantry. One charity runs both appeals. The same card pays into the same account. The charity divides the money between appeals in its own records, so the two requests look identical to the card processor.

Your payment worker restarts. It was waiting for an answer about the shelter when it went down two minutes ago. It hadn't sent the pantry payment yet. Both gifts are still wanted.

In this fictional integration the processor lets you attach a label to a payment. For 24 hours after it first receives the label in that account, it treats identical requests with that label as one operation. It returns the saved answer, reports a conflict if it's still busy or rejects an attempt to change the details. It can forget the label after that. For this first decision, assume all the requests arrive within minutes if they arrive at all.

**Which requests should carry the same label?** Write one beside the original shelter request, one beside a second attempt and one beside the pantry request. Try your scheme twice, first assuming the shelter payment went through and then assuming the request never arrived.

## Two gifts, three attempts

Use the donor's ID on all three and the pantry can get a copy of the shelter's answer. The charity might credit £24 to its appeals while collecting £12. Give each send a fresh label and the shelter could collect twice.

I'd use `shelter-83`, `shelter-83`, `pantry-29`. Each gift gets its own **idempotency key**. Within the processor's rules, repeating the same operation can leave the donor with a single charge even if the worker has to ask several times.

Save the key with the gift before any worker can send it. Include the account, amount, currency, exact request details or secure references to them, earliest possible send time and permission to collect. Give the donor a way back to that gift before they press *Donate*. Otherwise a browser that missed the confirmation can start an entirely new gift, complete with a legitimate new key.

If every copy will arrive well inside the protected period, retry the shelter payment with its saved key and details. If the original vanished, the retry can start the payment. A completed one returns its answer. An in-progress conflict means wait. The pantry can proceed independently.

What if the saved answer is a server error? Our processor can keep returning that error even if money moved. Replaying a saved error ten times gives you one observation.

Spend the next call looking up the payment itself. Suppose both gifts have now been sent, and the processor's statement shows one £12 charge. Which gift did it pay for? Look for the label in the processor's payment records and check the account, currency and amount too. Keep the case open if you can't tell.

## The donor withdraws the shelter gift

Rewind to the restart. Suppose the first shelter request vanished and the donor withdrew the gift before the worker came back. A fresh request would go through.

**How many charges will a perfectly functioning retry produce for the shelter?**

One. The donor now wants zero. Use a status check while you investigate a possible earlier charge. If a charge comes through, follow the charity's agreement with the donor about returning it.

A worker can read “still wanted,” pause, then send after the donor withdraws. Put the decision to allow each dispatch and the decision to withdraw in transactions that take turns on the same gift record. If withdrawal wins, block new attempts, including automatic retries. If dispatch wins, treat it as possibly on its way even after a crash. To promise that no later debit can occur, you'd also need the processor to stop every outstanding attempt.

## Optional · How much room is there to retry?

The processor can handle 100 calls a second. New gifts use 80. Thirty gifts need another attempt right now. All calls cost the same. How many retries can run this second if five status checks also need to go out?

There are **20** spare calls across all workers. The checks leave **15** for retries. Spread the rest over later seconds or they'll compete with first attempts. A delay has a cost of its own.

At hour 23 after the earliest possible send, a job can wait two hours in the queue. It might reach the processor at hour 25, after the key has gone. I'd stop automatic sends and give the charity's payments team the open case to match against processor records.

Even an early retry can arrive *first*. Imagine it reaches the processor at hour 1 and starts the clock. The original wanders in at hour 26 after the key has been removed. That's another way to collect twice. A guarantee needs a bound on the arrival of every copy, including automatic retries, with room for clock error and time in transit. Keeping the key forever at the charity can't extend the processor's memory.

---

*Sources.* The [restart and withdrawal scenarios](../../../research/investigations/uncertain.md#follow-one-purchase-across-a-restart) use Stripe API v1 as a specific example. [Delayed originals](../../../research/extensions/distributed.md#when-the-output-is-a-refund) can outlive key retention. Neither source predicts an exact deletion time. The charity, [call budget](../../../research/extensions/review/distributed.md#independent-checks) and queue delays are illustrative.

[Distributed Systems](README.md) · [Full sequence · Webhook acknowledgments →](webhook-acknowledgments.md) · [Route map](../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Short route · Replication and read consistency →](replication-and-read-consistency.md)
