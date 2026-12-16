# A four-week route through systems engineering

This selection takes **19 lessons and a closing incident** from the [full sequence](README.md). Each week has five stopping points. Use the pace that suits you. You can start on any day without notes from an earlier one.

You’ll need to follow a function call, read a small table and do some arithmetic. You can work through the database examples without running SQL. Pause at a decision and predict a result before reading the explanation. If your prediction differs, find the first step where the two paths diverge.

Leave **Interactive experience** sections closed while you make your prediction. They describe [proposed activities](README.md#reviewing-the-proposed-interactions) and may reveal the result.

At the foot of a lesson, follow **short route** to continue. When both routes lead to the same topic, they share one link. **Route map** brings you back to your week.

## Week 1 · Choosing boundaries and sharing resources

| Day | Lesson | Practice |
|---:|---|---|
| 1 | [API contracts](architecture/api-contracts/lesson.md) | Write one sentence a caller could safely act on after success. |
| 2 | [Module boundaries and coupling](architecture/module-boundaries/lesson.md) | Sketch the edits for a shared rule change and for a change that only one caller needs. |
| 3 | [Event loops, threads and processes](concurrency/execution-models/lesson.md) | Mark where a second task could start and what it could see. |
| 4 | [Atomicity and locks](concurrency/atomic-check-and-claim/lesson.md) | Try to make two operations interfere. Which step decides the outcome? |
| 5 | [Cancellation and cleanup](concurrency/cancellation-and-cleanup/lesson.md) | Draw a timeline ending at the last possible use of a resource. |

## Week 2 · Storing and querying data

| Day | Lesson | Practice |
|---:|---|---|
| 6 | [Tables, keys and constraints](data/records-and-room-conflicts/lesson.md) | Sketch a row and try to invent another row that would break a rule. |
| 7 | [Transactions and isolation](data/transactions-and-isolation/lesson.md) | Run two changes together and then one at a time. Compare the possible results. |
| 8 | [Joins, grouping and counts](data/joins-and-counts/lesson.md) | Work out a small result by hand. Try an item with no matches. |
| 9 | [Indexes and query plans](data/indexes-and-query-plans/lesson.md) | Compare how many entries each plan visits. Which edits would cost more with an index? |
| 10 | [Snapshots and cache invalidation](data/snapshots-and-cache-fills/lesson.md) | Trace an answer back to the moment its contents were chosen. |

## Week 3 · Measuring waits and reasoning across machines

| Day | Lesson | Practice |
|---:|---|---|
| 11 | [Tail latency and throughput](performance/tail-latency-and-throughput/lesson.md) | Try to account for every request that came due, including the slowest few. |
| 12 | [Worker and connection pools](performance/worker-and-connection-pools/lesson.md) | Follow a job through each wait. Predict what adding one worker would change. |
| 13 | [Partial failure and timeouts](distributed/partial-failure-and-timeouts/lesson.md) | Draw two different histories that would look alike to the caller. |
| 14 | [Retries and idempotency](distributed/retries-and-idempotency/lesson.md) | Decide what a second attempt would mean after a restart. |
| 15 | [Replication and read consistency](distributed/replication-and-read-consistency/lesson.md) | Give two readers different freshness needs. Can they use the same copy? |

## Week 4 · Operating and recovering a service

| Day | Lesson | Practice |
|---:|---|---|
| 16 | [Service levels and monitoring](reliability/service-levels/lesson.md) | Define a good outcome precisely enough for someone else to count it. |
| 17 | [Failure isolation and circuit breakers](reliability/failure-isolation/lesson.md) | Decide what to keep available when one dependency slows down. |
| 18 | [Rollback](reliability/rollback/lesson.md) | Try an ordinary operation after switching back. What could reveal a bad decision? |
| 19 | [Disaster recovery](reliability/disaster-recovery/lesson.md) | Pick a recovery point and name one change at risk of being lost. |
| 20 | [Closing incident](reopening/lesson.md) | Give a short handover. State what can run, who is waiting and when to check again. |

[Browse all six disciplines](README.md)
