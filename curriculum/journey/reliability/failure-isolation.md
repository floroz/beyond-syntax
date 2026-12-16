# Failure isolation and circuit breakers

You open your cloud drive to find a spreadsheet. The file list spins. Across town, four people are trying to buy more storage. The company that takes their payments has stopped answering.

How did a problem buying space make it impossible to see the files you already own?

Four workers handle both jobs. Each worker does one thing at a time. At the start of a minute, four purchases arrive just ahead of two requests for file lists. A payment holds a worker for two minutes before the worker gives up waiting. A list takes one minute and must finish in that minute. It needs no payment information. Everything else has room.

## Who gets a worker?

You can make one change before the requests arrive.

- Stop sending payments as soon as the first one times out.
- Allow only two payments at once. Turn away extra purchases immediately, before they take a worker or reach the payment company.

**How many people see their files on time under each rule? How many purchases will you need to investigate?**

With the first rule, all four payments start. By the time you hear about the first failure, both lists are already late. Any of the four purchases might have gone through. A switch that stops further calls once failures accumulate is a **circuit breaker**. This one opens on the first timeout.

The second rule leaves two workers for the lists. Both finish. Two buyers get a definite “Purchase didn't start.” The other two need a payment check. That's a **concurrency limit** on payments. Make the third buyer wait for permission while occupying a worker and you've lost part of the protection. Even separate groups of workers can run out of shared database connections.

## Let one buyer through

An open breaker refuses new payments. In this example it waits two more minutes after a timeout, then tries one real purchase. It refuses the rest until that purchase succeeds or times out. A timeout restarts the wait. Success restores ordinary admission the next minute.

The payment company recovers enough to handle two purchases at once. Within that limit, each finishes in a minute. Sending a larger batch makes **every** call in the batch hang. One trial succeeds. **Four buyers arrive together the next minute. How many get a confirmed upgrade that minute if you rely on the breaker alone?**

None can get a verified upgrade that minute. All four calls hang again. Keep the two-call limit in place and two succeed. If the company recovers enough for only one purchase, even the combined rules overload it. Increase traffic in small steps and watch for new timeouts. Count trial calls from all your servers together.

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

*Sources.* The [payment simulation](../../../research/extensions/reliability.md#failure-isolation) and [independent checks](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) use invented traffic and a sharp collapse under overload. [Shared worker exhaustion](../../../research/investigations/placement.md#isolation-can-justify-a-split-on-an-idle-fleet) explains the mechanism. An actual provider might refuse just the excess.

[Reliability and Production Engineering](README.md) · [Full sequence · Staged deployment →](staged-deployment.md) · [Route map](../month.md#week-4--operating-and-recovering-a-service) · [Short route · Rollback →](rollback.md)
