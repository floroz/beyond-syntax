# Tail latency and throughput · Where did sixteen customers go?

The desk tries a faster confirmation service. In a one-second test it finishes 184 decisions, up from 143. Its reported 99th percentile falls from four milliseconds to two. The occupancy report still arrives before noon. An engineer wants to ship it for the morning rush.

The door counter says **200** people came to the desk in that second.

## Choose a clock

This is an invented replay of the last second before noon. Each request is for a different available room. Both reports use the same snapshot taken just before this rush. One server handles them in arrival order. A decision counts when the desk receives the committed confirmation. The target is at least 99% within 50 ms of arrival at the door. The report must finish by noon.

- **Steady** takes 4 ms per confirmation. The report runs separately and finishes 80 ms into the second.
- **Fast** takes 2 ms per confirmation. Its report monopolizes the server for the first 80 ms, then releases it. Neither design has other costs.

The test client sends its first request at time zero. After each reply it spends 3 ms preparing the next. An alternative client sends one request every 5 ms, starting at zero. Both stop issuing work at 1,000 ms and follow their last request through its reply.

**Choose the client that should decide the release.** Before you calculate an average, write down the due times of the first three requests to Fast under each client. How many people could be waiting when the report finishes?

## Replay the stall

The waiting client sends at 0, 85 and 90 ms. Only one request is outstanding when the report finishes. The first reply takes 82 ms. Every later reply takes 2 ms. Fast sees one request at zero and 183 more from 85 through 995 in steps of five. Steady sees one every seven milliseconds from 0 through 994, or 143 in all.

The door keeps admitting people while the report runs. Sixteen requests are due from 0 through 75 ms, with a seventeenth due at 80. For request number `i`, counting from zero, the server can finish at `82 + 2i` ms while it has a backlog. The customer arrived at `5i`. Each successive customer waits three milliseconds less overall. Once the queue clears, each takes 2 ms.

| Request number | Due, ms | Reply, ms | Elapsed, ms |
|---|---:|---:|---:|
| 0 | 0 | 82 | 82 |
| 1 | 5 | 84 | 79 |
| 2 | 10 | 86 | 76 |
| 10 | 50 | 102 | 52 |
| 11 | 55 | 104 | 49 |

Requests 0 through 10 miss. The waiting test omitted sixteen arrivals overall and let later work arrive after the queue would have formed. Adding sixteen latency samples to its results wouldn't recreate that queue.

## Read the two numbers together

**Throughput** counts completions per unit of time. For this one-second rush, both servers finish 200 confirmations within the second. To find **p99**, sort the elapsed times from shortest to longest and take position `ceil(0.99 × count)`, numbering positions from one. For 200 results that's position 198, the third slowest. For the waiting client's 184 results it's position 183, the second slowest.

| Door replay | Confirmation p99 | Timely decisions per second | Late | Refused | Unfinished at noon | Report by noon |
|---|---:|---:|---:|---:|---:|---:|
| Steady | 4 ms | 200 | 0 | 0 | 0 | 1 of 1 |
| Fast | 76 ms | 189 | 11 | 0 | 0 | 1 of 1 |

I'd keep Steady for the rush. It costs two more milliseconds per confirmation but leaves the report off the customers' path. Fast delivers 94.5% on time against a minimum of 198 timely decisions. Check every reply against the allocation ledger before counting it. A design that returns receipts immediately could win a stopwatch test while delivering zero confirmations.

## Can Fast keep the report on the same server?

Steady needs separate report capacity. If that costs too much, try splitting Fast’s 80 ms of report work into two 40 ms stretches starting at 0 and 500 ms. Assume the report can pause and resume on the same snapshot for free. The first customer in each stretch waits 42 ms through confirmation. The queue drains well before the next stretch. All 200 meet the target and the report finishes at 540 ms. I'd test that option before buying a separate server. A query that must hold the server continuously rules it out.

## What if the next request needs the answer?

A clerk can prepare the next request only after reading the previous allocation. There is one clerk and no outside queue. Would you keep Steady?

Return to the original uninterrupted report. Here the waiting client models the work. The clock starts when the clerk has a request ready. Fast delivers 183 timely decisions out of 184, above 99%, against Steady's 143 out of 143. Both reports finish. I'd take Fast for that clerk if one late decision is acceptable. For a service with independent visitors and dependent follow-ups, replay the visitors on their own schedule and release each follow-up only after its prerequisite. Match request identifiers across the door, generator and replies. An empty server log cannot distinguish nobody arriving from everybody waiting outside.

*Evidence.* The [arrival comparison](../../../research/investigations/measurement.md#transfer-test--a-generator-that-waits-for-replies) checks the two arrival mechanisms on a different schedule. The desk timings here are calculated examples.

[Performance and Scalability](README.md) · [Month · day 10](../month.md#week-2--keep-one-database-honest) · [Next · Day 11 · locate the wait →](worker-and-connection-pools.md)
