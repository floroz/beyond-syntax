# From a reservation request to a service in production

**A proposed path through six disciplines.** A customer asks for the last room. The service replies immediately. Has it recorded a request, placed a temporary hold or guaranteed the booking? That distinction gives the entire journey a starting point. When the service later slows down, loses a reply or has to roll back, we know what it owes the customer.

The percentages are shares of editorial effort. The order follows what an engineer needs to understand next. Each discipline has a dedicated topic map with its boundaries, evidence and open questions. These are groups of related topics. Their size and eventual treatment can vary.

## The journey in one view

| Discipline | Topics in the proposed order | How the situation changes |
|---|---|---|
| 1 · [Software Architecture and Design](architecture.md) · **15%** | API contracts and responsibility → module boundaries and coupling → shared libraries and compatibility → synchronous calls and asynchronous handoffs → module or service | Two callers use the same carefully designed function. Can both see the last room free? |
| 2 · [Concurrency and Execution](concurrency.md) · **10%** | Processes, threads and event loops → interleavings, atomicity and locks → contention and deadlocks → ownership and retention → cancellation and cleanup | A lock protects temporary holds in one process. A second process and an importer can each bypass it. Where can all writers agree? |
| 3 · [Data Systems](data.md) · **15%** | Records, keys and constraints → transactions and isolation → joins and counting → indexes and query plans → snapshots and caches → partition keys and skew | The occupancy report now returns the right answer. When it runs, confirmations miss their deadline. Which resource runs out? |
| 4 · [Performance and Scalability](performance.md) · **15%** | Tail latency and throughput → queues and pools → backpressure and rate limits → scaling up and out → load balancing → capacity planning | Moving reports to a copy might help. How old may its answer be? What if edits alone will soon exceed one writer’s capacity? |
| 5 · [Distributed Systems](distributed.md) · **20%** | Partial failure and timeouts → retries and idempotency → messaging guarantees → replication and consistency → coordination and leader election → sharding and cross-shard transactions | A customer has a confirmation, a payment reply is missing and a replica is behind. Which operations can safely continue during a release failure? |
| 6 · [Reliability and Production Engineering](reliability.md) · **25%** | Service levels and monitoring → alerting → diagnosis → isolation, circuit breakers and degradation → staged deployment → migration and rollback → redundancy and failover → disaster recovery and reconciliation | **Finish by defending a recovery decision.** Identify what can stay open, what must stop, which evidence permits reopening and who still needs a reservation or payment resolved. |

## Three decisions about order

**Start with a commitment small enough to understand.** Architecture first means deciding who owns a confirmation and which changes should stay local. We can compare a module with a separate service here. We have to wait for the consequences of remote failure and independent releases before making a confident recommendation about a split.

**Measure before distributing.** A service can need remote payments on its first day. Its traffic may never justify splitting storage. Performance comes first so the engineer can price extra waits and retries and recognize when a cheaper query buys enough time. The later decision to distribute data can still be justified by failure isolation at low load.

**Give reliability the final word and an early role.** The opening design sets a rule about overlapping reservations and a target for time to an answer. Missing the time target occasionally may be acceptable. Confirming the same room twice cannot be paid for with a surplus of fast responses. The last discipline asks how to detect both, prevent a failure from spreading and restore a service that can honor the confirmations already issued.

## Where the research stands

The six editors assessed 36 decisions against the [reviewed collection](../../../research/review/README.md). **Supported** means the material can defend the stated comparison under its assumptions. **Partial** means it supports part of the reasoning but leaves an important alternative or condition open. **Gap** means the decisive comparison is missing. These are editorial judgments about this collection. They do not measure how much of a field we know or how well a subject can be taught.

| Discipline | Supported | Partial | Gap | Most valuable evidence to add |
|---|---:|---:|---:|---|
| [Architecture](architecture.md#module-or-service) | 2 | 2 | 1 | Compare the same mailer inside a small application and deployed separately. Hold the handoff fixed. What can change or fail independently? |
| [Concurrency](concurrency.md#processes-threads-and-asynchronous-work) | 2 | 2 | 1 | Trace the same requests on an event loop, worker threads and separate processes. Record which work overlaps and which state each can see. |
| [Data](data.md#indexes-and-query-plans) | 3 | 1 | 2 | Establish correct totals for joins with zero or many guests. Compare a scan, a query rewrite and an index under the same reads and writes. |
| [Performance](performance.md#load-balancing) | 3 | 2 | 1 | Compare routing policies when one instance slows and when every instance is waiting on the same database. |
| [Distribution](distributed.md#coordination-consensus-and-leader-election) | 4 | 2 | 0 | Existing cases show why authority matters. Trace a specific protocol through an election to see which acknowledged bookings survive and when the old leader loses its power to write. |
| [Reliability](reliability.md#alerting-and-incident-response) | 4 | 3 | 1 | Compare paging immediately, investigating later and waiting through a burst. Count missed customer outcomes and time still available to intervene. |
| **Total** | **18** | **12** | **6** | |

**I would investigate the single-database comparison first.** Without a credible estimate of what a simpler query or an index could buy, the case for scaling out rests on a weak alternative. The other priority for the opening stretch is the execution trace. It explains both the reach of a local lock and why a blocked worker can make a service slow even when CPU use is low.

## Where topics return

| Topic | First appearance | Later decision |
|---|---|---|
| Service boundaries | Architecture separates ownership of a booking from delivery of its receipt. | Distribution asks when the sender can forget the receipt. Reliability checks whether the mailer can fail without blocking bookings. |
| Timeouts | Concurrency separates giving up a wait from releasing a buffer. | Distribution asks whether a remote charge happened. Reliability accounts for charges still unresolved after a restore. |
| Stale reads | Data distinguishes an old snapshot from a late cache fill. | Distribution adds replay lag. Reliability asks which observations could establish [what happened to the actual read](../../../research/knowledge/freshness.md). |
| [Sharding](../../../research/knowledge/sharding.md) | Data tests which records a key keeps together. Performance measures what one writer can still carry. | Distribution tests agreement across owners. Reliability asks how to resume an interrupted move. A reader who needs the sharding decision today can enter directly through the linked case. |

The reservation service is a constructed thread through the proposals. The examples also include file imports, shared clients, payment processing, reports and webhooks. The sequence still needs testing with learners. See the [editorial rationale and illustrative interactions](../systems.md) for what the collection is intended to make visible.
