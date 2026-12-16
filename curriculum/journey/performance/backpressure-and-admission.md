# Backpressure and admission · Who gets the next two places?

Ten seconds before noon, the manager requests four sections of the occupancy report. All four must be ready by noon. At second 1, two customers ask for decisions by second 5. Their receipts promise a decision and reserve no room. A missed deadline still leaves the desk responsible for answering.

In this fictional shift two database operations can run together. Neither can pause. Each report section takes four seconds. Each decision takes one. One coordinator chooses the order for all producers. Dispatch and refusals take no time. Work ending at a given second frees its place before new work starts. A result at its deadline counts. The report sections share a fixed cutoff and require no assembly time.

## Fill in the dispatch book

The first two sections start at zero. At second 1 both places are occupied. The database refuses any attempt it can't start immediately. The desk can keep work in its own queue. Make a final attempt at the latest feasible start if the rule allows. Then record any unstarted item for follow-up outside this rush. Keep its original deadline.

**Choose twice.** Will you have each producer try every second until its latest possible start, or wait for the database to signal a free place? When both places return at second 4, will you send the two oldest items or the two with the earliest deadlines?

Write down what you'll send at 4 and what will still be missing at 5. The manager wants to know the age of the oldest waiting section too.

## Change one rule at a time

**Admission** controls what enters service. **Backpressure** lets the producer know when to hold back. A producer that waits for a free place can avoid a great many refused calls. Which item it sends next is a separate scheduling decision.

With oldest first, the remaining sections run from 4 to 8. Both customers have reached their last possible start at 4. They miss out. Retrying every second doesn't move a single finish earlier.

Count those attempts. The first two sections start once each. The next two each try at 0, 1, 2, 3 and 4. Each customer tries at 1, 2, 3 and 4. That's `2 + 10 + 8 = 20` visits to the database for four starts. Waiting for places cuts the visits to four. There are still two unanswered customers.

Now keep the producer waiting for free places and give the earlier deadlines priority. At 4 the decisions run together. At 5 the last two sections start and finish at 9. The oldest section waited five seconds upstream, one second longer than before. Anyone watching only the database queue would record **zero** wait throughout.

| Rule | Attempts | Refused attempts | Timely decisions | Timely sections | Complete report |
|---|---:|---:|---:|---:|---|
| Retry each second, oldest first | 20 | 16 | 0 of 2 | 4 of 4 | Yes |
| Wait for places, oldest first | 4 | 0 | 0 of 2 | 4 of 4 | Yes |
| Retry each second, earliest deadline first | 22 | 16 | 2 of 2 | 4 of 4 | Yes |
| Wait for places, earliest deadline first | 6 | 0 | 2 of 2 | 4 of 4 | Yes |

With retries, switching priority adds two attempts because the two waiting sections try again at 5. The same six jobs finish either way under the earlier-deadline rule. I'd combine that order with waiting for places. The coordinator needs space for four pending jobs at the busiest point and a reliable way to hear about releases. Give each accepted request a durable identity and reconcile it with either a decision or a pending obligation. A refused attempt never went into service in this example. A lost reply after a booking commit would require checking the outcome before repeating the work.

**Now delay the signal by one second.** Both places are known free at zero, but the coordinator hears about the release at 4 only at 5. The customers lose their last chance at 4. The remaining sections run from 5 to 9. Here the 22-attempt policy buys two timely decisions if refusals really are cheap. Even one scheduled check at 4 could recover them if the coordinator knows the durations. Measure notification delay before relying on the signal alone.

## Would a rate limit do?

Imagine admitting one section per second, starting at zero. If each takes one second, one place suffices. Change only the duration to four seconds. At second 2 the third start is allowed by the rate limit but both places are still occupied. A **rate limit** bounds starts over time. A **concurrency limit** bounds simultaneous holds. Neither determines who gets a turn or how old the upstream work can become.

## The printer needs two seconds

Return to instantaneous signals. The manager now needs every section by second 8 to print by noon. Would you still promise both customers a decision by 5?

Four sections need sixteen place-seconds. Two places supply exactly sixteen by second 8. Giving the customers two place-seconds would push the last sections to 9, so the desk would flag them for follow-up at 4 under its stopping rule. Even with perfect knowledge no ordering fits. Seek a faster query or independent capacity, or arrange a later print time. If the desk has already accepted both promises, name the affected people and give them a revised time. Repeatedly deferring the same section without tracking its original due time would hide the failure.

*Evidence.* The [producer comparison](../../../research/extensions/performance.md#admission-and-backpressure) counts attempts under fixed arrivals. The [scheduling example](../../../research/review/capacity.md#one-more-feasible-trade) shows why even starting the first long job can be a consequential choice.

[Performance and Scalability](README.md) · [Next, spend a fixed expansion budget →](vertical-and-horizontal-scaling.md)
