# Which decisions can the evidence support?

**16 December 2026** · [Engineering knowledge base](../knowledge/README.md) · [Earlier critical review](../review/README.md) · [Review of these extensions](review/README.md)

A schedule that's cheap to read can be expensive to correct. A worker that handles every request can still leave customers waiting too long. Each row below names the narrower comparison that the available evidence can actually defend. Open the linked case for the assumptions, contrary examples and reading notes.

## Reading the record

[Architecture](architecture.md) · [Execution](concurrency.md) · [Data](data.md) · [Performance](performance.md) · [Distribution](distributed.md) · [Reliability](reliability.md)

The [original topic maps](../../curriculum/discovery/topics/README.md) assessed the [earlier review](../review/README.md) at `a1dd855`. The 36 decision groups had **18 supported comparisons, 12 partial and 6 gaps**. “Supported” meant a defensible comparison under stated assumptions. “Partial” meant an important condition or rival was missing. A “gap” lacked the decisive comparison.

**After review, 34 comparisons are supported within their stated assumptions and two remain partial.** Every original gap now has a worked comparison. The partial rows name the missing evidence needed for the broader question, including where a test covered only one mechanism. A local purchasing or release decision still requires local facts even in a supported row.

The evidence column describes how each comparison was established, separately from that judgment.

- **18 retained** conclusions still rest on the earlier reviewed work. Its corrections and limits stand.
- **15 demonstrated** comparisons now include a local experiment or a deterministic simulation. The result applies to that setup. Check the linked notes before transferring the mechanism to a different workload.
- **3 derived** comparisons reason from documented contracts, explicit assumptions or both. Where a row includes several kinds of evidence, its label describes the central comparison. The last column names the remaining uncertainty.

A single legal execution can disprove a guarantee. A count from an invented arrival schedule cannot estimate how frequently the failure occurs in production. In particular, the appropriate booking deadline, spending decision and value of separate releases still require local evidence.

Six independent investigators received the charter, a bounded decision brief and a named subset of earlier investigations or reviews. Each began in a fresh context with GPT-6.3 Astra at High effort. These were targeted extensions to the earlier review. Each file keeps original notes on the primary passages consulted, with access limits and either the working or a reproduction for the comparison.

## Software architecture and design

| Decision | Before | Reviewed | Evidence for the comparison | Where the result stops |
|---|---|---|---|---|
| API responsibility | Supported | Supported | **Retained.** [Approval can reserve a room where a receipt only promises a decision](../investigations/conflicts.md#what-did-the-organizer-obtain). | The workplace must establish whether callers can wait for approval. |
| Module boundaries | Partial | Supported | **Demonstrated.** [Moving the cleanup calculation behind the booking operation reduced two rule edits to one](architecture.md#module-boundaries). The desk view stayed local in both versions. | The result depends on the callers sharing the same policy. Count coordinated edits in the real service. |
| Shared client compatibility | Supported | Supported | **Retained.** [The first matching error handler changed across tested releases](../review/interfaces.md#results-from-released-packages). | Which caller actually retried needs its own trace. |
| Direct or deferred mail | Partial | Supported | **Demonstrated locally.** [The deferred reply survived both cuts. One pending row could mean either one or two messages had been accepted](architecture.md#restart-check). | The stub waits 50 ms and remembers every key. Measure pickup delays under load and check actual provider retention. The earlier reply cannot promise acceptance. |
| Separate deployment | Gap | Partial | **Demonstrated locally.** [A process boundary contained the crash](architecture.md#separate-deployment). [Replacing only the mailer kept the desk process running during a release freeze](architecture.md#replacing-a-running-mailer). | Both still depended on the store. The freeze and release rules were imposed. Measure actual patch delays, coordinated changes and operating costs before paying for separate releases. |

## Concurrency and execution

| Decision | Before | Reviewed | Evidence for the comparison | Where the result stops |
|---|---|---|---|---|
| Event loop, threads or processes | Gap | Supported | **Demonstrated.** [A suspended read let a second request finish while a blocking read held the loop](concurrency.md#execution-models). Separate processes held distinct room state. | Trace one runtime's actual storage and scheduling. A second thread need not provide parallel CPU execution. |
| Local atomicity | Partial | Supported | **Demonstrated.** [One stored claimant hid two successful replies](concurrency.md#temporary-holds). A final uninterrupted decision or a shared lock prevented the extra promise. | All contenders must use the same owner or lock. A global lock also delayed unrelated work. |
| Contention and deadlock | Partial | Supported | **Demonstrated.** [A two-owner cycle needed intervention. A common order allowed both transfers to complete](concurrency.md#transfer-waits). | Ordering the named locks cannot rule out other dependencies, starvation or slow owners. |
| Borrowing and retention | Supported | Supported | **Retained.** [A view can keep a backing array reachable](../investigations/lifetime.md#correct-values-can-retain-too-much). | Savings depend on which other references remain. |
| Timeout and cleanup | Supported | Supported | **Retained.** [Reuse must wait for the read and all consumers to release access](../review/interfaces.md#lifetime). Stream progress needs separate accounting. | Actual teardown and cancellation times remain unmeasured. |

## Data systems

| Decision | Before | Reviewed | Evidence for the comparison | Where the result stops |
|---|---|---|---|---|
| Record ownership and constraints | Partial | Supported | **Derived.** [A whole-room revision detects disjoint edits too. Keyed claims still need interval enforcement](data.md#schedule-ownership). | The comparison counts logical conflicts. Measure schedule growth, retry rates and cross-room moves. |
| Transaction isolation | Supported | Supported | **Retained.** [A room constraint can coexist with a violated staffing limit](../review/effects.md#conflicting-claims). | Crash survival needs a named failure and durability tests. |
| Join cardinality | Gap | Supported | **Demonstrated.** [A join can both double one booking and drop another, preserving the total](data.md#occupancy-totals). Aggregating registrations first matched the ledger. | The room-minute sum assumes non-overlap. Registration volume differs from unique people. |
| Indexes and plans | Gap | Supported | **Demonstrated.** [The ordinary index helped a ten-row lookup and slowed a 90,000-row report](data.md#query-plans). [Adding the fee beat the scan](data.md#hold-the-query-shape-fixed) but [increased the cost of fee edits](data.md#include-commit-in-the-write-comparison). | Fresh SQLite cache misses can still be served by the operating system. Local commit times exclude checkpoints and concurrent traffic. |
| Snapshots and cache fills | Supported | Supported | **Retained.** [A late fill and an old snapshot can each return the previous revision](../review/placement.md#read-consistency--three-histories-and-a-failed-remedy). | A successful reread cannot identify the original path. |
| Partition keys | Supported | Supported | **Retained.** [A hot key or overloaded combination can rule out a placement](../review/placement.md#independent-recomputation). | Passing one capacity bound cannot prove the next move feasible. |

## Performance and scalability

| Decision | Before | Reviewed | Evidence for the comparison | Where the result stops |
|---|---|---|---|---|
| Tail latency and throughput | Supported | Supported | **Retained.** [Changing when arrivals come due can reverse a result](../review/observation.md#measurement--keep-the-warning-condition-the-rollout). | Recover the actual demand process before choosing a generator. |
| Worker and connection pools | Supported | Supported | **Retained.** [Another worker can merely relocate a wait](../investigations/capacity.md#the-marginal-job-worked-through). | Sizing requires occupancy through release, even after abandonment. |
| Admission and backpressure | Partial | Supported | **Demonstrated.** [Waiting for a slot eliminated refused attempts. Changing who went next saved the two customer deadlines](performance.md#admission-and-backpressure). | Producers still owe delayed work. The modeled turns assume reliable capacity signals. |
| Vertical or horizontal growth | Partial | Supported | **Demonstrated in simulation.** [Equal spending lifts different limits when the bottleneck moves. A purchase that meets every deadline under even arrivals can fail under bursts](performance.md#vertical-or-horizontal-growth). | Prices, protection and rates are assumptions. Measure the writer, standby, pooled connections and deadlines together before spending. |
| Load balancing | Gap | Supported | **Demonstrated.** [Fewest-active routing helped with one slow instance but failed to save bookings at a saturated database](performance.md#load-balancing). | Count deadlines by class. A routing policy can make a report late even with the same number of timely bookings. |
| Capacity planning | Supported | Supported | **Retained.** [A faster forecast can consume a whole retry window](../review/placement.md#independent-recomputation). | Validate the actual launch curve, maintenance and restore limits. |

## Distributed systems

| Decision | Before | Reviewed | Evidence for the comparison | Where the result stops |
|---|---|---|---|---|
| Partial failure | Supported | Supported | **Retained.** [One timeout fits three remote states](../investigations/uncertain.md#two-histories-and-a-third-possibility). | Only joined records can establish what a provider actually did. |
| Idempotent retries | Supported | Supported | **Retained.** [A retry after withdrawal can create the first charge](../review/effects.md#uncertain-effects). | Check authorization and provider scope. Even [the original message can arrive after retention expires](distributed.md#when-the-output-is-a-refund). |
| Messaging and delivery | Partial | Supported | **Demonstrated locally.** [Atomic updates recovered the right total at every tested interruption](distributed.md#messaging-and-delivery). An external refund can escape a broker transaction. | Kafka and provider outcomes are contract deductions. Verify duplicate protection, retention and replay at the receiver. |
| Replication and consistency | Supported | Supported | **Retained.** [Receive, flush and replay support different conclusions](../review/placement.md#read-consistency--three-histories-and-a-failed-remedy). | Verify the actual reader and fallback capacity. Seeing one's own edit does not establish current permission. |
| Consensus and elections | Partial | Supported | **Derived.** [Raft's election, log matching and commit rules protect a committed booking in the modeled partition. A separate destination can still accept an obsolete writer](distributed.md#consensus-and-elections). | A destination enforcing only the highest observed token has a window before the successor acts. Check authority where effects commit. |
| Cross-shard transactions | Supported | Supported | **Retained.** [A split can separate claims on one scarce resource](../investigations/conflicts.md#when-two-different-rooms-must-compete). | [Agreement on a commit and isolation of competing decisions need separate checks](distributed.md#when-two-writers-must-agree). Test a failed participant and compare moving whole table groups. |

## Reliability and production engineering

| Decision | Before | Reviewed | Evidence for the comparison | Where the result stops |
|---|---|---|---|---|
| Service levels and monitoring | Partial | Partial | **Derived, target open.** [Following each original request exposes late or missing decisions that fast receipts conceal](reliability.md#service-levels-and-monitoring). | A missing observation leaves an unknown. Search and video behavior cannot set the booking deadline. Measure retries and abandonment here. |
| Paging policy | Gap | Supported | **Demonstrated.** [A saturation alert and a customer alert can save the same count in different incidents](reliability.md#paging-policy). Waiting for a pattern can miss a sparse failure. | Response time, quiet periods and the cost of a needless page determine which rule earns its keep. |
| Incident diagnosis | Supported | Supported | **Retained.** [Original read evidence separates three stale histories](../review/placement.md#read-consistency--three-histories-and-a-failed-remedy). | Later health establishes none of them. |
| Isolation, breakers and degradation | Partial | Supported | **Demonstrated.** [A limit preserved reads. A successful probe still admitted too much work during recovery](reliability.md#failure-isolation). | The modeled dependency recovers in steps. Measure how much an actual trial predicts and reconcile uncertain payments. |
| Staged deployment | Partial | Supported | **Demonstrated.** [A small sample caught a common failure but missed a sparse path and expanded before a delayed job ran](reliability.md#staged-deployment). | Count affected customers through queued work. The direct switch avoids mixed versions only under a stronger deployment assumption. |
| Migration and rollback | Supported | Supported | **Retained.** [The first incompatible operation and the time needed to return both constrain rollback](../review/histories.md#migration). | Verify every old writer and time the failed opening too. |
| Redundancy and failover | Supported | Supported | **Retained.** [A majority of controllers can lack acknowledged changes](../review/histories.md#recovery). | Prove history, exclusive authority, protection and capacity for the proposed opening. |
| Recovery and reconciliation | Supported | Supported | **Retained.** [Restore can leave independent obligations outstanding](../investigations/recovery.md#can-this-backup-repair-this-unit). | Time the actual restore and reconcile partner records before evidence expires. |
