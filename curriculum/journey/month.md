# A four-week route through systems engineering

This selection takes **19 lessons and a closing incident** from the [full sequence](README.md). Each week has five stopping points. Use the pace that suits you. You can start on any day without notes from an earlier one.

You’ll need to follow a function call, read a small table and do some arithmetic. You can work through the database examples without running SQL. Pause at a decision and predict a result before reading the explanation. If your prediction differs, find the first step where the two paths diverge.

At the foot of a lesson, follow **Short route** to stay with this selection.

## Week 1 · Choosing boundaries and sharing resources

| Day | Lesson | Question to try |
|---:|---|---|
| 1 | [API contracts](architecture/api-contracts.md) | Which result does a successful response guarantee? |
| 2 | [Module boundaries and coupling](architecture/module-boundaries.md) | Which changes should require callers to edit their code? |
| 3 | [Event loops, threads and processes](concurrency/execution-models.md) | Where can a second task run, and which state will it see? |
| 4 | [Atomicity and locks](concurrency/atomic-check-and-claim.md) | Which steps must appear indivisible to a competitor? |
| 5 | [Cancellation and cleanup](concurrency/cancellation-and-cleanup.md) | When can a resource be reused after a timeout? |

## Week 2 · Storing and querying data

| Day | Lesson | Question to try |
|---:|---|---|
| 6 | [Tables, keys and constraints](data/records-and-room-conflicts.md) | What does one row represent, and which combinations are valid? |
| 7 | [Transactions and isolation](data/transactions-and-isolation.md) | What can concurrent changes do to a rule that spans rows? |
| 8 | [Joins, grouping and counts](data/joins-and-counts.md) | When tables meet, how many times should each item count? |
| 9 | [Indexes and query plans](data/indexes-and-query-plans.md) | How much work does a query do, and is an index worth maintaining? |
| 10 | [Snapshots and cache invalidation](data/snapshots-and-cache-fills.md) | Which version of the data did a read actually see? |

## Week 3 · Measuring waits and reasoning across machines

| Day | Lesson | Question to try |
|---:|---|---|
| 11 | [Tail latency and throughput](performance/tail-latency-and-throughput.md) | Which slow requests does a benchmark capture? |
| 12 | [Worker and connection pools](performance/worker-and-connection-pools.md) | Which resource is a queued job waiting for? |
| 13 | [Partial failure and timeouts](distributed/partial-failure-and-timeouts.md) | Which remote outcomes fit the caller's observations? |
| 14 | [Retries and idempotency](distributed/retries-and-idempotency.md) | When is another attempt safe and still wanted? |
| 15 | [Replication and read consistency](distributed/replication-and-read-consistency.md) | Which reads can a copy serve, and how fresh must it be? |

## Week 4 · Operating and recovering a service

| Day | Lesson | Question to try |
|---:|---|---|
| 16 | [Service levels and monitoring](reliability/service-levels.md) | Whose experience does a service target measure? |
| 17 | [Failure isolation and circuit breakers](reliability/failure-isolation.md) | How much work can a struggling dependency safely take? |
| 18 | [Rollback](reliability/rollback.md) | Which operations can an earlier release still perform correctly? |
| 19 | [Disaster recovery](reliability/disaster-recovery.md) | Which state should a restore recover, and how long will it take? |
| 20 | [Closing incident](reopening.md) | What can resume now, and what still needs an owner? |

[Browse all six disciplines](README.md)
