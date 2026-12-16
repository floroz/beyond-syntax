# Beyond Syntax · How software behaves in production

**Revised curriculum proposal.** For engineers who ship software and want to understand what happens after a request leaves their code. Follow a change through a working system, make a prediction, then change a condition that could overturn it. Keep the system small when a single process or database can reveal the whole problem.

## Six disciplines

The percentages divide editorial effort across the collection. They express where to invest in explanation, cases and interaction. A difficult simulation might take more effort than several short explorations. The percentages say nothing about how often engineers encounter a problem or how long a learner should spend here.

| Discipline | Share | Decision at the center | Representative topics |
|---|---:|---|---|
| Reliability and production engineering | **25%** | What can we safely keep running, change or restore? | Observability, incident diagnosis, failure isolation, graceful degradation, staged releases, migrations, rollback, recovery |
| Distributed systems | **20%** | What can one participant know or promise when another is slow, unreachable or acting independently? | Partial failure, timeouts, retries, idempotency, message delivery, replication, consistency guarantees, coordination |
| Data systems | **15%** | How should we store, read and change data while preserving the rules that matter? | Data modeling, indexes and query plans, transactions, isolation, snapshots, cache invalidation, partition keys, sharding |
| Performance and scalability | **15%** | Which change will let more useful work finish on time? | Latency distributions, throughput, saturation, queues, worker pools, backpressure, load balancing, capacity planning |
| Software architecture and design | **15%** | Which parts of the system should be able to change or fail independently? | Module and service boundaries, coupling, API contracts, compatibility, shared libraries, synchronous calls and asynchronous handoffs |
| Concurrency and execution | **10%** | What is still running, which state can it touch and who can stop it? | Interleavings, atomicity, locks, contention, cancellation, ownership, buffer reuse, memory retention |

The first four account for **75%**. Reliability gets the largest share because the choice to intervene, wait or recover recurs across the collection. Distributed systems gets room to show how plausible local decisions combine into unexpected outcomes. Architecture and execution keep the collection useful to an engineer changing a single service on an ordinary day.

## What would the learner actually change?

Each row proposes a different kind of interaction. The examples adapt [reviewed research](../../research/review/README.md). Their teaching value remains to be tested.

| Discipline | Let the engineer… | What becomes visible | What changes the answer? |
|---|---|---|---|
| Reliability | [Roll back a payments release](../../research/knowledge/return.md) before or after the first partial refund. | The old release starts successfully but can offer a full refund on an order with only 70 of 100 left. | An intermediate release understands the remaining balance. Keeping partial refunds disabled until cutover is another option. |
| Distributed systems | [Lose the request on its way out or the reply on its way back](../../research/knowledge/commitment.md#after-the-reply-disappears). Then retry. | The caller sees the same timeout in two different histories. A repeated request can be the first charge. | The buyer withdraws while the outcome is unknown. Duplicate protection alone cannot settle whether another attempt is authorized. |
| Data systems | [Move customers between writers](../../research/knowledge/sharding.md#can-this-layout-possibly-work) and watch the busiest one. | Four writers with capacity 100 each average 60 units of work, yet one customer needs 115. Keeping that customer whole defeats every arrangement. | Splitting by document may help until every document edit also has to update the same account balance. |
| Performance | [Delay a dependency](../../research/knowledge/capacity.md) and choose whether to add workers, queue requests or decline some work. | CPU can fall while waiting calls occupy every worker. More workers may just move the queue downstream. | Spare downstream capacity makes extra workers useful. A fixed downstream limit changes the case for admitting more work. |
| Architecture | [Move retry policy](../../research/knowledge/lifetime.md#what-should-stay-shared) into a client shared by preview and checkout. Change one caller’s needs. | Both callers benefit from the same error classification. Only one can safely repeat the operation without checking purchase state. | When both operations share the same guarantees and policy, a common retry decision becomes easier to defend. |
| Concurrency | [Time out a read](../../research/knowledge/lifetime.md#a-timeout-leaves-two-independent-questions), reuse its buffer, then let the first read finish. | Stopping the wait leaves a writer able to change the next caller’s bytes. | Once the operation has relinquished access and consumers are finished, the buffer can return to the pool. |

## How a topic crosses disciplines

Give each topic a recognizable place to start. Follow it into another discipline when the decision changes.

**“Should we shard our database?”** Start in **Data systems** with the difference between adding a copy and dividing write ownership. If nobody can say what is saturated, turn to **Performance**. A slow report might be cheaper to move off peak. If writes really must split, return to **Data systems** to test a key against actual demand. Cross into **Distributed systems** when one operation needs agreement across writers. Finish in **Reliability** by asking how the team would resume an interrupted move. A reader who solves the problem by moving the report can stop there.

**“Why did my saved change disappear?”** Start in **Distributed systems** with what a successful save promises the next reader. In **Data systems**, distinguish [a lagging replica, a delayed cache fill and an old transaction snapshot](../../research/knowledge/freshness.md). In **Reliability**, ask which observations would distinguish them during an incident. Sending every read to the primary still leaves two explanations open.

## A possible month with one service

The sequence below follows a fictional reservation service. Each week adds one complication. The relative weights apply to the whole collection, so a month can follow a narrower interest.

| Week | Situation | Where the reader’s judgment should change |
|---|---|---|
| 1 · One service | Two people see the last place and both try to reserve it. | Find the point where availability becomes a commitment. Move the check and observe which interleavings can still [break the shared limit](../../research/knowledge/authority.md#both-requests-can-be-legitimate). |
| 2 · Another participant | Payment succeeds but the reply disappears. A shared client retries. | Separate a failed wait from a failed operation. Decide which caller knows enough to retry and who resolves the missing outcome. |
| 3 · A busy afternoon | A reporting job competes with reservations. Moving reads to a replica makes some confirmations appear to vanish. | Measure the scarce resource. Decide which reads may lag, what a customer must see and whether dividing writes would help at all. |
| 4 · A bad release | A new cancellation policy allows partial refunds. A defect forces a decision about rollback. | Locate the first operation the old release cannot safely handle. Decide which functions can stay open and how to reconcile outstanding payments. |

One useful check on transfer is to leave payments behind. A file import times out while the reader still holds a buffer. Which part of the payment argument survives? In both cases the caller has stopped waiting. For the file, the decisive evidence is the writer’s last access. A duplicate request identifier won't establish that.

## What gets taught in context

- **Correctness and verification** run through all six disciplines. A proposed fix should face a case that defeats the original design and a [check capable of detecting it](../../research/knowledge/evidence.md). An overloaded service also needs a load test that still sends work when replies slow down.
- **Security and privacy** enter where authority or disclosure changes the answer. A profile editor may tolerate a stale display. Someone whose [delegated access was withdrawn](../../research/knowledge/authority.md#a-withdrawal-can-leave-work-behind) should lose access according to the agreed revocation guarantee. The same read policy may fail that promise.
- **Computer science foundations** appear at the decision they explain. Count moved elements when [binary search leaves insertion expensive](../../research/knowledge/discarding.md#a-cheap-search-can-make-an-expensive-insertion). Follow a reference when a tiny result keeps a large allocation alive. Draw message order when a timeout leaves two possible outcomes. Formal notation can follow if it makes the decision clearer.
- **Domain modeling, interaction and collaboration** supply the meaning of a confirmation, what a person can still undo and who has authority to repair a disputed outcome. Keep those consequences present even when the mechanism is technical.

## Evidence and limits

The [reviewed investigations](../../research/investigations/README.md) already give us a strong starting point for the six worked comparisons. The broader topic list is a proposal. Three gaps matter most before treating the headings as promises to readers.

1. **Everyday operations.** The current evidence is strongest on failures, recovery and migration. Alert selection, routine observability, graceful degradation and staged releases need stronger comparisons. A quarter of the effort here is an investment decision.
2. **Data access and performance.** We can explain a poor sharding key in depth. We need comparably good cases for keeping one database, improving a query plan or adding an index and paying its write cost. Load balancing also needs a stronger case.
3. **Architecture at modest scale.** Caller contracts and shared dependencies are well represented. The evidence is thinner on deciding when a module should become a service, when an asynchronous handoff pays for itself and when to remove an existing boundary.

Leave broad language surveys, stand-alone complexity drills, catalogues of design patterns and vendor configuration tours outside the initial proposal. A topic earns more space when changing a realistic condition changes the best decision and the learner can see why. The [earlier alternatives](README.md) remain available for comparison. No lesson inventory or duration is fixed.
