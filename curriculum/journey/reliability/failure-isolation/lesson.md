# Failure isolation and circuit breakers

You open your cloud drive to find a spreadsheet. The file list spins. Across town, four people are trying to buy more storage. The company that takes their payments has stopped answering.

How did a problem buying space make it impossible to see the files you already own?

Four workers handle both jobs. Each worker does one thing at a time. At the start of a minute, four purchases arrive just ahead of two requests for file lists. A payment holds a worker for two minutes before the worker gives up waiting. A list takes one minute and must finish in that minute. It needs no payment information. Everything else has room.

## Who gets a worker?

Write the six arrivals in order. The first four want to buy space. The last two just want their files. Try three ways of handling the same rush.

- Send every payment until the first timeout tells you to stop.
- Check for a free payment slot **before** assigning a worker. Allow two calls at once and immediately refuse any extra purchases.
- Do the same two-call check **after** assigning a worker. Keep the worker while its buyer waits for a slot.

**Predict who sees their files at the one-minute deadline. Which buyers need a payment check when the first two minutes are up?** Count only calls already sent at that boundary, before admitting any waiting buyer.

<details>
<summary>Interactive experience · Find two places for the file lists</summary>

Line up four buyer receipts and two file requests beside four empty worker places. Choose where to put the two payment slots or remove the limit. Step through arrivals in order. Log each dispatch on the drive's side. Leave the provider's record hidden while the call goes unanswered. A worker waiting for a slot still occupies a place.

Stop first at the list deadline, then just after the two-minute timeouts, before any new dispatch. Keep separate labels for refused, waiting, sent without confirmation and list completed or late. Release timed-out workers while leaving the corresponding payment records open. Compare a different admission rule from the same empty start. All six arrivals and the silent provider are simulated in the browser.

</details>

With no limit, all four payments start. By the time the first failure reaches you, both lists are late. Any of the four purchases might have gone through. A switch that stops further calls once failures accumulate is a **circuit breaker**. This one opens on the first timeout.

With the early check, two workers remain free and both lists finish. Two buyers get a definite “Purchase didn't start.” The other two need a payment check. That's a **concurrency limit** on payments.

Move that same check inside the worker and the payment company still sees only two calls. Buyers three and four are waiting, each holding a worker. Both lists miss the deadline again. Look for every resource the jobs share. Even separate groups of workers can run out of shared database connections.

## Let one buyer through

Return to the run with four timeouts. The open breaker refuses new payments for two more minutes, then tries one real purchase. It refuses the rest until that purchase succeeds or times out. A timeout restarts the wait. Success restores ordinary admission the next minute.

One trial succeeds. Four buyers arrive together the next minute. The payment company can now handle either one or two calls at once. You don't know which. Within its limit each call finishes in a minute. Sending a larger batch makes **every** call in the batch hang.

**Would you admit one, two or all four buyers? Keep your choice and try both possible limits. How many buyers get an upgrade, a definite refusal or an uncertain charge in each case?**

<details>
<summary>Interactive experience · Reopen after one successful purchase</summary>

Begin with the four unanswered calls in a separate ledger. Advance past two minutes of refusals and watch a single trial return a confirmation. Set the admission limit for the next four buyers before revealing their results. Place admitted calls together against the provider's capacity. Label the rest refused before dispatch.

Keep capacity hidden until the reader chooses. Replay that same decision at capacities of two and one beside identical trial receipts. In this local model an oversized batch stalls as a unit for two minutes. Otherwise every admitted call confirms in one. Compare confirmations, refusals and new unresolved charges, then try a different limit.

</details>

The trial proved the provider could handle one call at that moment. Admit one and you get one upgrade and three refusals in either case. Admit two and you refuse two. The other two get upgrades if capacity is two, uncertain charges if it's one. Admit all four and you have four more payments to investigate either way.

I'd start with one if a missing reply could tie up a buyer's money for days. That costs a possible second sale. Increase traffic in small steps and watch for new timeouts. Count trial calls from all your servers together.

## Optional · Follow all 42 purchases

Here are the results of a simulation adapted to cloud storage. Each row handles the same traffic. A refusal happens before dispatch. *Unknown* means the payment company may still have charged the buyer.

| Policy | Timely lists out of 24 | Refused purchases | Confirmed payments | Unknown |
|---|---:|---:|---:|---:|
| Two-call limit | 24 | 22 | 16 | 4 |
| Breaker | 12 | 24 | 10 | 8 |
| Both | 24 | 25 | 15 | 2 |

To reproduce it, number the minutes 0 through 11. Two lists and four distinct purchases arrive each minute, except minutes 2 through 4, with just two purchases each. Purchases go first. Nothing queues or retries. The provider can take zero starts in minutes 0–3, two in 4–7 and four thereafter. Successful calls take one minute. Oversized batches hold workers for two.

With both rules, the first two payments occupy workers in minutes 0 and 1. The breaker refuses payments in minutes 2 and 3, then lets one buyer through in minute 4. That avoids the second stalled batch the limit alone would admit in minute 2.

Compared with the limit alone, you have two fewer uncertain purchases to investigate, three more refusals and one fewer confirmed payment. I'd use both if uncertainty is costly. If buyers seldom come back after a refusal and the provider can resolve missing replies quickly, I'd lean toward the limit alone.

## What the buyer sees

Save a purchase reference before sending payment. After a timeout, show *Pending* with a time for the next update. Keep existing files available. Check with the payment company before charging again. Turning away a retry tells you nothing about an earlier attempt.

If a charge comes through after the offer expires, check whether you can still honor the price and apply the upgrade once. Otherwise arrange a refund and tell the buyer. Giving the worker back freed up the file list. Someone still owns the purchase.

---

*Sources.* The [payment simulation](../../../../research/extensions/reliability.md#failure-isolation) and [independent checks](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) use invented traffic and a sharp collapse under overload. [Shared worker exhaustion](../../../../research/investigations/placement.md#isolation-can-justify-a-split-on-an-idle-fleet) explains the mechanism. An actual provider might refuse just the excess.

[Reliability and Production Engineering](../README.md) · [Full sequence · Staged deployment →](../staged-deployment/lesson.md) · [Route map](../../month.md#week-4--operating-and-recovering-a-service) · [Short route · Rollback →](../rollback/lesson.md)
