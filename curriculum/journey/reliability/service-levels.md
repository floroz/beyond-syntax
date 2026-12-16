# Service levels · Does a receipt count?

At 08:30 the application reports a perfect morning. Every accepted request got a receipt in less than a second. That receipt promises a decision. Only a confirmation grants the room. The clerk disagrees. Several customers are still on the phone waiting to learn whether they have a room.

For this shift the desk promised a **correct booking decision within one second for at least 99% of eligible requests**. Start at the first valid submission at the desk or self-service entrance, before admission to a worker. Finish when the caller receives the decision. A booking conflict backed by the schedule is a valid decision. A refusal because the service is busy leaves the question unanswered.

## Settle the disagreement

A clerk's independent record covers the 200 distinct eligible requests first submitted between 08:00 and 08:30. Every deadline has passed. These groups are disjoint.

| What happened | Requests |
|---|---:|
| Confirmed correctly within a second | 177 |
| Correctly declined because the room was taken, within a second | 19 |
| Receipt immediately, confirmation after three seconds | 2 |
| Refused at the entrance because the queue was full | 1 |
| Receipt immediately, no decision found | 1 |

Did the team meet the promise? Decide whether to investigate the missing result even if the percentage passes. What if the customer tried three more times with the same request ID?

## Build a measure the clerk can check

A **service level indicator** is the measured result. The **objective** is the target for a stated set of requests over a stated time. Here (177 + 19) / 200 gives **98% verified successes**. The target permits two misses. Three are certain and one result is unknown. The fast receipts explain how the application could report success while the desk fell short.

Join each original submission to its returned decision and time, then check the decision against the booking record at the moment it was made. Keep unmatched submissions visible. A missing reply record could mean lost telemetry. Count it as unverified, investigate the obligation and say how the uncertainty affects the reported result. Even proving the missing answer was correct and timely raises this shift only to 98.5%. Trace that receipt to a decision even on a day when the percentage passes.

Keep the original start time through all three retries. They cost capacity and deserve their own count, but they represent one customer decision here. A new request for another room would have its own identity. Measure receipt delivery separately if the review desk also promises it.

## A target can pass during a serious failure

Tomorrow 198 of 200 requests receive correct, timely decisions. The other two receive incompatible confirmations for the same room and hour. Even excluding both from the success count, the percentage meets 99%. Stop conflicting allocations and account for both customers immediately. An allowance for missed deadlines can never authorize a double booking.

Now move the same software to a venue that allocates rooms by lottery each Friday. A fast durable receipt may be exactly what applicants need on Monday. Measure that promise and separately follow every receipt to Friday's decision. Before adopting the one-second target anywhere, compare actual wait times with abandonment, repeated calls and travel decisions. Try the reporting window too. Suppose there are 100 requests a day, seven misses late Sunday, seven early Monday and no others. Each Monday-to-Sunday week scores 693 out of 700, exactly 99%. A rolling seven days containing both bursts scores 686 out of 700, or 98%. Keep the contractual report and inspect opening hours separately if those callers bear the failures.

*Evidence.* The shift is invented. The weekly example comes from a controlled comparison. [Monitoring evidence](../../../research/extensions/reliability.md#service-levels-and-monitoring) and [the demand comparison](../../../research/knowledge/capacity.md#reconstruct-the-demand-before-sizing-the-cure) explain why the starting population matters. Neither establishes this venue's deadline.

[Reliability](README.md) · [Full sequence · decide when to wake someone →](paging.md) · [Month · day 16](../month.md#week-4--operate-the-service-people-already-depend-on) · [Day 17 →](failure-isolation.md)
