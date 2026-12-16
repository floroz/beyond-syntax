# Which decisions can the evidence support?

**16 December 2026** · [Engineering knowledge base](../knowledge/README.md) · [Earlier critical review](../review/README.md)

A schedule that's cheap to read can be expensive to correct. A worker that handles every request can still leave customers waiting too long. Each row below names the narrower comparison that the available evidence can actually defend. Open the linked case for the assumptions, contrary examples and reading notes.

## Reading the record

[Architecture](architecture.md) · [Execution](concurrency.md) · [Data](data.md) · [Performance](performance.md) · [Distribution](distributed.md) · [Reliability](reliability.md)

The [starting record](../review/README.md) underlies the assessment at `a1dd855`. The 36 decision groups had **18 supported comparisons, 12 partial and 6 gaps**. “Supported” meant a defensible comparison under stated assumptions. “Partial” meant an important condition or rival was missing. A “gap” lacked the decisive comparison.

- **18 retained** conclusions still rest on the earlier reviewed work. Its corrections and limits stand.
- **13 demonstrated** comparisons now include a local experiment or a deterministic simulation. The result applies to that setup. Check the linked notes before transferring the mechanism to a different workload.
- **5 derived** comparisons reason from documented contracts, explicit assumptions or both. Where a row includes several kinds of evidence, its label describes the central comparison. The last column names the remaining uncertainty.

A single legal execution can disprove a guarantee. A count from an invented arrival schedule cannot estimate how frequently the failure occurs in production. In particular, the appropriate booking deadline, spending decision and value of separate releases still require local evidence.

Six independent investigators received the charter, a bounded decision brief and a named subset of earlier investigations or reviews. Each began in a fresh context with GPT-6.3 Astra at High effort. These were targeted extensions to the earlier review. Each file keeps original notes on the primary passages consulted, with access limits and either the working or a reproduction for the comparison.

## Software architecture and design

| Decision | Before | Now | Where the result stops |
|---|---|---|---|
| API responsibility | Supported | **Retained.** [Approval can reserve a room where a receipt only records intent](../investigations/conflicts.md#what-did-the-organizer-obtain). | The workplace must establish whether callers can wait for approval. |
| Module boundaries | Partial | **Demonstrated.** [Moving the cleanup calculation behind the booking operation reduced two rule edits to one](architecture.md#module-boundaries). The desk view stayed local in both versions. | The result depends on the callers sharing the same policy. Count coordinated edits in the real service. |
| Shared client compatibility | Supported | **Retained.** [The first matching error handler changed across tested releases](../review/interfaces.md#results-from-released-packages). | Which caller actually retried needs its own trace. |
| Direct or deferred mail | Partial | **Derived.** [Recording the same mail obligation before replying removed a send from the critical path](architecture.md#direct-or-deferred-mail). | Only valid for a reply that can precede mail acceptance. A lost acknowledgment can still lead to repeat delivery. |
| Separate deployment | Gap | **Demonstrated.** [Putting the worker in its own process can contain a crash without a separate release](architecture.md#separate-deployment). | A shared store can still block both paths. Release frequency and operating cost need local evidence. |

## Concurrency and execution

| Decision | Before | Now | Where the result stops |
|---|---|---|---|
| Event loop, threads or processes | Gap | **Demonstrated.** [A suspended read let a second request finish while a blocking read held the loop](concurrency.md#execution-models). Separate processes held distinct room state. | Trace one runtime's actual storage and scheduling. A second thread need not provide parallel CPU execution. |
| Local atomicity | Partial | **Demonstrated.** [One stored claimant hid two successful replies](concurrency.md#temporary-holds). A final uninterrupted decision or a shared lock prevented the extra promise. | All contenders must use the same owner or lock. A global lock also delayed unrelated work. |
| Contention and deadlock | Partial | **Demonstrated.** [A two-owner cycle needed intervention. A common order allowed both transfers to complete](concurrency.md#transfer-waits). | Ordering the named locks cannot rule out other dependencies, starvation or slow owners. |
| Borrowing and retention | Supported | **Retained.** [A view can keep a backing array reachable](../investigations/lifetime.md#correct-values-can-retain-too-much). | Savings depend on which other references remain. |
| Timeout and cleanup | Supported | **Retained.** [Reuse requires the last writer to release access](../review/interfaces.md#lifetime). Stream progress needs separate accounting. | Actual teardown and cancellation times remain unmeasured. |

## Data systems

| Decision | Before | Now | Where the result stops |
|---|---|---|---|
| Record ownership and constraints | Partial | **Derived.** [A whole-room revision detects disjoint edits too. Keyed claims still need interval enforcement](data.md#schedule-ownership). | The comparison counts logical conflicts. Measure schedule growth, retry rates and cross-room moves. |
| Transaction isolation | Supported | **Retained.** [A room constraint can coexist with a violated staffing limit](../review/effects.md#conflicting-claims). | Crash survival needs a named failure and durability tests. |
| Join cardinality | Gap | **Demonstrated.** [A join can both double one booking and drop another, preserving the total](data.md#occupancy-totals). Aggregating registrations first matched the ledger. | The room-minute sum assumes non-overlap. Registration volume differs from unique people. |
| Indexes and plans | Gap | **Demonstrated.** [The same chosen index helped a ten-row lookup and slowed a 90,000-row report](data.md#query-plans). Changing indexed fields altered more pages. | Warm in-memory SQLite runs isolate plan choices. Physical reads and durable write latency remain open. |
| Snapshots and cache fills | Supported | **Retained.** [A late fill and an old snapshot can each return the previous revision](../review/placement.md#0508--three-histories-and-a-failed-remedy). | A successful reread cannot identify the original path. |
| Partition keys | Supported | **Retained.** [A hot key or overloaded combination can rule out a placement](../review/placement.md#independent-recomputation). | Passing one capacity bound cannot prove the next move feasible. |

## Performance and scalability

| Decision | Before | Now | Where the result stops |
|---|---|---|---|
| Tail latency and throughput | Supported | **Retained.** [Changing when arrivals come due can reverse a result](../review/observation.md#measurement--keep-the-warning-condition-the-rollout). | Recover the actual demand process before choosing a generator. |
| Worker and connection pools | Supported | **Retained.** [Another worker can merely relocate a wait](../investigations/capacity.md#the-marginal-job-worked-through). | Sizing requires occupancy through release, even after abandonment. |
| Admission and backpressure | Partial | **Demonstrated.** [Waiting for a slot eliminated refused attempts. Changing who went next saved the two customer deadlines](performance.md#admission-and-backpressure). | Producers still owe delayed work. The modeled turns assume reliable capacity signals. |
| Vertical or horizontal growth | Partial | **Derived.** [Equal spending lifts different limits when the bottleneck moves](performance.md#vertical-or-horizontal-growth). A larger fleet can exhaust the writer's connection budget. | The prices, protection and capacity rates are assumptions. No matched production cost comparison is available. |
| Load balancing | Gap | **Demonstrated.** [Fewest-active routing helped with one slow instance but failed to save bookings at a saturated database](performance.md#load-balancing). | Count deadlines by class. A routing policy can make a report late even with the same number of timely bookings. |
| Capacity planning | Supported | **Retained.** [A faster forecast can consume a whole retry window](../review/placement.md#independent-recomputation). | Validate the actual launch curve, maintenance and restore limits. |

## Distributed systems

| Decision | Before | Now | Where the result stops |
|---|---|---|---|
| Partial failure | Supported | **Retained.** [One timeout fits three remote states](../investigations/uncertain.md#two-histories-and-a-third-possibility). | Only joined records can establish what a provider actually did. |
| Idempotent retries | Supported | **Retained.** [A retry after withdrawal can create the first charge](../review/effects.md#uncertain-effects). | Duplicate protection depends on provider scope, retention and concurrent attempts. |
| Messaging and delivery | Partial | **Demonstrated locally.** [Atomic updates recovered the right total at every tested interruption](distributed.md#messaging-and-delivery). An external refund can escape a broker transaction. | Kafka and provider outcomes are contract deductions. Verify duplicate protection, retention and replay at the receiver. |
| Replication and consistency | Supported | **Retained.** [Receive, flush and replay support different conclusions](../review/placement.md#0508--three-histories-and-a-failed-remedy). | Verify the actual reader and fallback capacity. Seeing one's own edit does not establish current permission. |
| Consensus and elections | Partial | **Derived.** [Raft's voting rule protects a committed booking. A separate destination can still accept an obsolete writer](distributed.md#consensus-and-elections). | A destination enforcing only the highest observed token has a window before the successor acts. Check authority where effects commit. |
| Cross-shard transactions | Supported | **Retained.** [A split can separate claims on one scarce resource](../investigations/conflicts.md#when-two-different-rooms-must-compete). | Test cross-owner coordination during failure and compare moving whole table groups. |

## Reliability and production engineering

| Decision | Before | Now | Where the result stops |
|---|---|---|---|
| Service levels and monitoring | Partial | **Derived, target open.** [Counting the original requests exposes late or missing decisions that fast receipts conceal](reliability.md#service-levels-and-monitoring). | Waiting behavior in search or video cannot set a booking deadline. Measure repeat attempts and abandonment for this service. |
| Paging policy | Gap | **Demonstrated.** [A saturation alert and a customer alert can save the same count in different incidents](reliability.md#paging-policy). Waiting for a pattern can miss a sparse failure. | Response time, quiet periods and the cost of a needless page determine which rule earns its keep. |
| Incident diagnosis | Supported | **Retained.** [Original read evidence separates three stale histories](../review/placement.md#0508--three-histories-and-a-failed-remedy). | Later health establishes none of them. |
| Isolation, breakers and degradation | Partial | **Demonstrated.** [A limit preserved reads. A successful probe still admitted too much work during recovery](reliability.md#failure-isolation). | The modeled dependency recovers in steps. Measure how much an actual trial predicts and reconcile uncertain payments. |
| Staged deployment | Partial | **Demonstrated.** [A small sample caught a common failure but missed a sparse path and expanded before a delayed job ran](reliability.md#staged-deployment). | Count affected customers through queued work. The direct switch avoids mixed versions only under a stronger deployment assumption. |
| Migration and rollback | Supported | **Retained.** [The first incompatible operation and the time needed to return both constrain rollback](../review/histories.md#migration). | Verify every old writer and time the failed opening too. |
| Redundancy and failover | Supported | **Retained.** [A majority of controllers can lack acknowledged changes](../review/histories.md#recovery). | Prove history, exclusive authority, protection and capacity for the proposed opening. |
| Recovery and reconciliation | Supported | **Retained.** [Restore can leave independent obligations outstanding](../investigations/recovery.md#can-this-backup-repair-this-unit). | Time the actual restore and reconcile partner records before evidence expires. |
