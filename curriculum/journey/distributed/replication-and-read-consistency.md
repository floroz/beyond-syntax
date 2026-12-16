# Replication and read consistency · Can the receipt page say “pending” again?

At 09:00 the primary database commits Jo's confirmation at position 820. Jo opens the booking on another device. It says “pending.” A colleague checks the replica and finds position 820 safely on disk.

A **replica** keeps another copy of the database. In this example the primary sends an ordered record of changes. A replica receives the bytes, saves them to durable storage, then **replays** them by applying the changes to the records a new query can see. Positions are comparable on the same uninterrupted history. Jo's devices can both retrieve the minimum position saved with the confirmation from a separate reliable session record.

## Choose a route for three readers

Twenty milliseconds after the commit you have these readings. The data below is invented. Every query takes 10 ms after it starts. Allow no extra routing cost, bypass caches and open a fresh view at query start. East has spare read capacity.

| Database | Durable through | Applied through | More information |
|---|---:|---:|---|
| Primary | 820 | 820 | Can start 12 extra reads immediately, then no more this second |
| East replica | 820 | 818 | Applies through 820 in another 35 ms |
| West replica | 819 | 819 | Next update time unknown |

Jo allows 60 ms from now and expects to see the confirmation or a later change. A second customer with the same minimum allows 25 ms. A planner can use a count up to a minute old and has evidence that East's applied view is only half a second old.

**Assign each read.** Predict which complete within budget. Reset the scenario. Instead of one short-deadline customer, send 20 of them together. How many can you confidently serve?

## Spend the wait where it helps

Jo can wait on East for replay through 820, then start a fresh query. That takes 45 ms. Opening the query's view before the wait can preserve “pending” even when replay finishes. The shorter deadline buys only 15 ms of waiting. I'd go straight to the primary for that customer. The planner can use East immediately. A gap of two positions alone would tell us nothing about elapsed seconds.

For a burst of 20 short requests all arriving now, only **12** fit the stated fallback capacity. West might catch up, but there's no evidence it will do so in time. Keep a bounded wait for another eligible route or report a delay to the rest. If West instead guarantees replay by 15 ms and can start eight queries together then, all 20 can finish. At 16 ms those eight miss by 1 ms. Returning “pending” would contradict a confirmation the desk already issued.

Seeing at least your own completed change is called **read-your-writes**. If Jo cancels at 821, seeing the cancellation instead of 820 is fine. If nearly every reader needs this guarantee, the service could wait for selected replicas to apply each change before replying to the writer. Writers now depend on those replicas. A read routed to a different copy still needs checking.

## Try to disprove your diagnosis

Suppose West takes over without ever receiving 820 and writes a different change at 821. The number passes the test even though Jo’s booking is gone. Verify the new history includes Jo’s commit before accepting its positions.

Back on the uninterrupted history, a minute later all copies have caught up. Did replica lag cause Jo's original result? You need the answering server and its replay position when the query took its view. An earlier transaction snapshot or a late cache fill could have produced the same answer on the primary. [Trace those paths separately](../data/snapshots-and-cache-fills.md).

Now a colleague revokes a helper's document access at 821. The helper's remembered minimum is 820. Would East at 820 be safe for a new download? It passes the minimum while missing the withdrawal. A check begun after revocation must include that decision. If permission must hold at release, protect the release itself against a concurrent withdrawal. The extra coordination buys a different promise.

*Evidence.* The [freshness investigation](../../../research/knowledge/freshness.md#locate-the-old-answer) distinguishes the three read paths. [Limits of a minimum revision](../../../research/knowledge/freshness.md#when-a-newer-number-is-insufficient) include changes by other people and a new primary missing part of the old history.

[Distributed Systems](README.md) · [Full sequence · which replica can take over? →](consensus-and-leader-election.md) · [Month · day 13](../month.md#week-3--work-leaves-the-process) · [Day 14 →](partial-failure-and-timeouts.md)
