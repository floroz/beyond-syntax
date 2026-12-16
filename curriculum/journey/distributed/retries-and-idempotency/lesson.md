# Retries and idempotency

A donor gives £12 to the winter shelter and £12 to the food pantry. One charity runs both appeals. The same card pays into the same account. The charity divides the money between appeals in its own records, so the two requests look identical to the card processor.

Your payment worker restarts. It was waiting for an answer about the shelter when it went down two minutes ago. It hadn't sent the pantry payment yet. Both gifts are still wanted.

In this fictional integration the processor lets you attach a label to a payment. For 24 hours after it first receives the label in that account, it treats identical requests with that label as one operation. It returns the saved answer, reports a conflict if it's still busy or rejects an attempt to change the details. It can forget the label after that. For this first decision, assume all the requests arrive within minutes if they arrive at all.

## Two gifts, three attempts

**Give each outgoing request a label. Which ones should match?** Plan the labels before the first send. Write down the shelter original, the shelter retry after the restart and the pantry request. Once a request leaves, its label is fixed.

Predict the statement twice. In one history the original succeeded and its reply disappeared. In the other the original never arrived. Let the remaining requests finish in order. Assume every new payment succeeds. Can you match each appeal to its own charge in both histories?

<details>
<summary>Interactive experience · Match three slips to two gifts</summary>

Lay out the two £12 authorizations beside three outgoing slips, with a restart between slips one and two. Let the reader create a label or reuse any earlier one on each slip. Dispatch locks the labels. Run both histories side by side in the browser. At the processor, group arrivals by account and label. Add a statement row for each new payment and mark a returned copy of an earlier receipt as *reused*. Lose the first reply in the completed history.

Trace each answer the worker actually receives back to its charge and forward to the charity's gift records. Mark which gift first caused each charge, even if its reply was lost. Leave both statement totals and any unmatched, shared or misassigned charges visible. Rewind before dispatch to change the scheme. Use the fictional processor's sequential success case throughout this run.

</details>

Give each send a fresh label and the statement reads £36 if the first request succeeded, £24 if it vanished. Use the donor's ID everywhere and both statements read £12. The worker has two answers, but the pantry and the shelter are claiming the same money.

Try `A`, `B`, `A`. Both statements show £24. If the original succeeded, the shelter caused both charges. The pantry gets a copy of the first shelter receipt.

I'd use `shelter-83`, `shelter-83`, `pantry-29`. Both statements now read £24. In one history the shelter retry retrieves a receipt. In the other it creates the charge. Each gift has its own **idempotency key**, a name the processor recognizes across attempts to carry out that one operation.

## What must survive the restart?

Save the key with the gift before any worker can send it. Include the account, amount, currency, exact request details or secure references to them, earliest possible send time and permission to collect. Give the donor a way back to that gift before they press *Donate*. Otherwise a browser that missed the confirmation can start an entirely new gift, complete with a legitimate new key.

If every copy will arrive well inside the protected period, retry the shelter payment with its saved key and details. If the original vanished, the retry can start the payment. A completed one returns its answer. An in-progress conflict means wait. The pantry can proceed independently.

What if the saved answer is a server error? Our processor can keep returning that error even if money moved. Replaying a saved error ten times gives you one observation.

Spend the next call looking up the payment itself. Suppose both gifts have now been sent, and the processor's statement shows one £12 charge. Which gift did it pay for? Look for the label in the processor's payment records and check the account, currency and amount too. Keep the case open if you can't tell.

## The donor withdraws the shelter gift

Rewind to the restart. Suppose the first shelter request vanished and the donor withdrew the gift before the worker came back. A fresh request would go through.

**Run the retry with the saved key. How many shelter charges does the donor get, and how many do they want?** Which decision should the worker make on the same record as the withdrawal?

<details>
<summary>Interactive experience · The donor calls during the restart</summary>

Start with a lost original, a saved shelter key and a withdrawal on the gift record. Let the worker send from its old queue or consult the gift record as it claims permission to dispatch. Pair the resulting statement with the amount still authorized. Leave the pantry out of this run.

Rewind the local sequence and grant dispatch just before withdrawal. Hold the outgoing slip in transit until after withdrawal, then deliver it. Keep the authorization time and debit time visible together.

</details>

An unchecked retry creates one shelter charge. The donor wants zero. The processor has never seen this key before. Use a status check while you investigate a possible earlier charge, and follow the charity's agreement with the donor about returning any money collected.

A worker can read “still wanted,” pause, then send after the donor withdraws. Put the decision to allow each dispatch and the decision to withdraw in transactions that take turns on the same gift record. If withdrawal wins, block new attempts, including automatic retries. If dispatch wins, treat it as possibly on its way even after a crash. To promise that no later debit can occur, you'd also need the processor to stop every outstanding attempt.

## Optional · How much room is there to retry?

The processor can handle 100 calls a second. New gifts use 80. Thirty gifts need another attempt right now. All calls cost the same. How many retries can run this second if five status checks also need to go out?

There are **20** spare calls across all workers. The checks leave **15** for retries. Spread the rest over later seconds or they'll compete with first attempts. A delay has a cost of its own.

At hour 23 after the earliest possible send, a job can wait two hours in the queue. It might reach the processor at hour 25, after the key has gone. I'd stop automatic sends and give the charity's payments team the open case to match against processor records.

An early retry can arrive *first*. Send the original at hour 0 and hold it in transit. The retry reaches the processor at hour 1 and starts the clock. **Mark the end of guaranteed protection. How many charges are possible if the original arrives at hour 24, 25 or 26?** Compare a processor that forgets the key the moment it can with one that keeps it throughout.

<details>
<summary>Interactive experience · Follow a payment that arrives a day late</summary>

On a local timeline, send the original at hour 0 and hold it in transit. Deliver the retry at hour 1. Start a 24-hour band at that arrival. Let the original arrive at hour 24, 25 or 26. Compare a processor that keeps the key throughout with one that forgets it the instant protection ends. Keep the charity's saved key visible throughout.

</details>

At hour 24 both histories give one charge. In this example protection ends exactly at hour 25. From that instant, including hour 26, a retained label still ties both requests to one shelter charge. A forgotten label allows a second charge. To guarantee a single charge you need a bound on the arrival of every copy, including automatic retries, with room for clock error and time in transit. Keeping the key forever at the charity can't extend the processor's memory.

---

*Sources.* The [restart and withdrawal scenarios](../../../../research/investigations/uncertain.md#follow-one-purchase-across-a-restart) use Stripe API v1 as a specific example. [Delayed originals](../../../../research/extensions/distributed.md#when-the-output-is-a-refund) can outlive key retention. Neither source predicts an exact deletion time. The charity, [call budget](../../../../research/extensions/review/distributed.md#independent-checks) and queue delays are illustrative.

[Distributed Systems](../README.md) · [Full sequence · Webhook acknowledgments →](../webhook-acknowledgments/lesson.md) · [Route map](../../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Short route · Replication and read consistency →](../replication-and-read-consistency/lesson.md)
