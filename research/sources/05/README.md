# 05 · Architecture and distributed systems research notebook

Research date 2026-12-15 · GPT-6.3 Astra · High effort

The [discipline](../../../curriculum/disciplines/05-architecture-and-distributed-systems.md) retains 14 IDs. The [prior review](../../reviews/05.md) describes the earlier draft. I revisited the passages behind S1–S26 and added S27–S41. Entries below identify the portions actually consulted. The source list is keyed by lesson, so a reused source has one full entry at its first substantial use.

The central question is which answer a caller can rely on when components disagree. The opening sequence moves from a measurable outcome to model, code and deployment boundaries. Single-row conflicts precede cross-row rules. Replication precedes sharding so that readers can distinguish a second copy from a different subset of data. Lost replies and overload motivate the difference between learning an outcome and being allowed to decide it. The closing pair distinguishes durable intent from business recovery.

Scenarios, numbers, checks and recommendations are editorial. Paper results, product contracts and practitioner arguments have different limits. These are worked traces, without workload measurements, fault injection, live provider tests or a new proof of any protocol.

## 05.01 · What did the shopper receive?

The prior scenario left the queue’s recovery cost implicit. With an empty queue, constant service and no discarded work, 600 × 600 = 360,000 submissions and 500 × 600 = 300,000 completions leave 60,000 pending. Even two seconds after the final arrival at most 301,000 have completed, below the 356,400 needed. No assumption about FIFO scheduling is necessary for that bound. With arrivals stopped, 60,000 ÷ 500 = 120 seconds to drain. Continued arrivals at capacity would prevent draining. A separate receipt promise changes the decision. There is no evidence that the database is the bottleneck.

- S1 · Len Bass, Paul Clements and Rick Kazman, [Software Architecture in Practice](https://www.informit.com/content/images/9780321815736/samplepages/0321815734.pdf) — 3rd ed., §4.4, pp. 68–69. B14. Publisher sample, six-part scenario on printed p. 69. The stimulus and source, affected part, circumstances, response and measurable outcome turn a quality adjective into a test. They leave the event that counts as success to the stakeholders.

- S27 · AWS, [Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — The duplicitous nature of queues. Operational account. The same buffering that helps absorb interruptions can delay work beyond its useful lifetime during recovery. The throughput and percentile targets here are invented.

## 05.02 · Identity and authority

Keep a contact attached to a person across an employer change. End one entitlement while leaving the legal account intact. Two valid scopes do not force two databases. The contact history and entitlement policy are assumptions to confirm with Support, including who is allowed to see old cases. A shared account identifier is appropriate for account-wide rules. The unit conversion check tests whether a translation carries enough meaning.

- S2 · Eric Evans, [Domain-Driven Design Reference](https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf#page=9) — 2015, Bounded Context and Context Map. B12. Public reference, printed pp. 2 and 28–29. A model applies within declared bounds. Map real contacts, translations and influence between models before proposing a reorganization. Evans also warns that excessive fragmentation costs coherence. Direct PDF access failed initially. The indexed publisher PDF supplied the text of both entries. The reference is a companion to the book.

- S3 · Martin Fowler, [Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — shared concepts and translation. Fowler’s 2014 explanation describes concepts shared across models with different meanings. The mapping is the integration work. This interpretation draws on Evans, so agreement here is not independent empirical confirmation.

## 05.03 · The dependency that survived the interface

An interface returning an object that still fetches data on access preserves the closed-session failure. Pass complete facts if cheap. Invert the lookup if the policy decides when to pay for it. Substituting a fake checks the shape of the dependency. It cannot establish that the real adapter returns a coherent set of facts. If eligibility can change before payment, 05.06–07 apply again.

- S4 · Robert C. Martin, [The Clean Architecture Dependency Rule](https://www.informit.com/articles/article.aspx?p=2832399) — Crossing Boundaries and Which Data Crosses the Boundaries. B16. Public chapter excerpt, figure 22.1 and the following two subsections. A policy can call an external implementation through an interface declared on the policy side. Independent values keep storage-specific assumptions from flowing back in. This is design advice.

- S28 · Alistair Cockburn, [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture) — Stage 3, mock database. The worked example substitutes an in-memory implementation for a repository while retaining the same application code. It gives a practical test of replaceability. It does not require an interface for a value already known by the caller.

## 05.04 · A false common rule

The proposed loan count is 3 + 1 for borrowing and 3 + 0 for renewal. The rule is a maximum of three after the change. A guard over the initial count gets renewal wrong. Start with a function and move interacting transitions together if callers can change the loan and queue inconsistently. This is a judgment about rule ownership. Whether renewals can displace a waiting reader depends on library policy.

- S5 · Martin Fowler, [Patterns of Enterprise Application Architecture catalog](https://martinfowler.com/eaaCatalog/) — Transaction Script, Domain Model and Optimistic Offline Lock. B17. Public catalog summaries only. A transaction script organizes one operation procedurally. A domain model puts behavior with data. An optimistic offline lock detects conflicts across a business transaction. These definitions support alternatives in 05.04 and 05.06 without specifying the break-even point or database semantics.

- S29 · Martin Fowler, [Anemic Domain Model](https://martinfowler.com/bliki/AnemicDomainModel.html) — mapping costs and domain logic. Practitioner argument. Objects with no business behavior may incur persistence mapping costs while leaving logic scattered. Fowler allows a coordinating service alongside a model. This essay and S5 have the same author. I retained simple procedures for independent rules and made the transition test my own.

## 05.05 · The remaining shared resource

Moving pricing does nothing about the original process running out of memory. A separately limited report worker can contain its own memory failure if the host reserves enough for checkout. Limiting connections still leaves disk bandwidth shared. Compare order latency, memory pressure and storage queues with and without the report. Correlated spikes warrant investigation. A controlled comparison would help establish cause. Independent releases might justify a pricing service later. A consumer compatibility test covers only the behavior it exercises.

- S6 · Mark Richards and Neal Ford, [Fundamentals of Software Architecture](https://www.oreilly.com/library/view/fundamentals-of-software/9781098175504/ch07.html) — 2nd ed., ch. 7 opening. B15. The publisher preview says operational properties can vary within a system and code metrics miss external dependencies such as databases. This is stronger evidence for the shared-storage check than the [authors’ site](https://fundamentalsofsoftwarearchitecture.com/), the prior S6, which only describes coverage. Also inspected the [Part I preview](https://www.oreilly.com/library/view/fundamentals-of-software/9781098175504/part01.html) for the distinction between logical and physical architecture. Its contents list was a navigation aid only.

- S7 · Martin Fowler, [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) — service overhead and unstable boundaries. Practitioner report, 2015, opening observations and two reasons for starting small. Service management and moving responsibilities between services both cost time. The author’s experience cannot identify a universal team size or prove a migration strategy.

- S18 · Microsoft, [Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Solution, connection pools. Microsoft’s example isolates clients in separate connection pools so that one failure need not exhaust all callers. The memory boundary and shared storage test extend that reasoning to this case.

- S30 · Ham Vocke, [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Contract Tests, fig. 9. Figure 9 and accompanying text describe executable consumer expectations run against providers. That suggests how to evaluate a proposed interface before releasing the producer. Removing a dependency on private tables also requires migrating the reader.

## 05.06 · The point of comparison

A and B read 12. A changes 12 to 13. Under the named isolation level B’s guarded update either finds no matching row or waits and rechecks after A commits. Preserve the draft because deletion and concurrent editing can both look like zero matches. Assume a stable identifier and a revision that never repeats. Higher isolation can produce a transaction failure instead. Adding to the stored counter avoids overwriting independent contributions. Replaying a contribution twice remains a separate problem.

- S8 · PostgreSQL Global Development Group, [Transaction Isolation](https://www.postgresql.org/docs/18/transaction-iso.html) — 18, §§13.2.1–3. Read the [rolling manual](https://www.postgresql.org/docs/current/transaction-iso.html) and checked the versioned chapter. Read Committed re-evaluates an update predicate after waiting for a committed competitor. PostgreSQL Repeatable Read implements snapshot isolation. Serializable can abort work that cannot safely commit together. Retrying includes the reads that informed the decision. These details depend on the database and isolation level.

- S22 · Microsoft, [Handling Concurrency Conflicts](https://learn.microsoft.com/en-us/ef/core/saving/concurrency) — EF Core, version predicate and Resolving concurrency conflicts. The example uses a key plus original concurrency token in the update. A zero-row result raises a conflict. The application can compare proposed, original and stored values. The exception is framework-specific. Refreshing a token alone would discard the concurrent edit in this case.

## 05.07 · Two correct row updates

Replaced the staffing example because it too closely resembles the paper’s on-duty example. The two €70 approvals depend on the same aggregate but write different request rows. Each reads a state without the other’s approval. Both together spend €140 against €100. There is no serial order in which the second approval is legal. The rule must cover all paths that can spend or reduce the budget. A single conditional debit against a shared balance would be another design, provided the debit and approval commit together.

- S21 · PostgreSQL Global Development Group, [Data Consistency Checks at the Application Level](https://www.postgresql.org/docs/18/applevel-consistency.html) — 18, §§13.4.1–2. Also read the [rolling version](https://www.postgresql.org/docs/current/applevel-consistency.html). Serializable transactions can enforce cross-row checks if all relevant participants follow the discipline. A transaction that acquired an explicit lock after fixing its snapshot may still observe a state from before the wait. Lock ordering and isolation level matter.

- S31 · Michael J. Cahill, Uwe Röhm and Alan D. Fekete, [Serializable Isolation for Snapshot Databases](https://people.eecs.berkeley.edu/~kubitron/courses/cs262a-F13/handouts/papers/p729-cahill.pdf) — 2008, fig. 1 and §§2.1–2. The paper distinguishes a conflicting update to the same item from a cycle in which each transaction reads something the other changes. Snapshot isolation rules out the former outcome while admitting the latter. Figure 1 gives the staffing case and §2.2 gives an explicit history. The Berkeley-hosted paper was retrievable via the indexed PDF after direct opening failed.

- S32 · PostgreSQL Global Development Group, [Constraints](https://www.postgresql.org/docs/18/ddl-constraints.html) — 18, §5.5, Unique Constraints. A uniqueness rule can cover a pair of columns. PostgreSQL normally permits multiple nulls, so both seat and performance are required here. The example assumes a table of active reservations. Keeping cancelled rows would require a different constraint or representation.

## 05.08 · Ask which copy answered

There are two independent traces. First, commit 8, receive the log on the replica, open a fresh query there before replay and see 7. A new query after replay can see 8. Second, begin a fill from 7, commit 8, invalidate the entry, complete replay and finally install the delayed 7. A fresh database read now shows 8 while a cache hit returns 7. To distinguish them, trace the serving node, query snapshot and returned revision on each path. A direct read of a different replica or a later observation alone cannot reconstruct the original race.

The exercise assumes an ordered, never-reused per-address revision, no branch in the retained history, and a session minimum preserved independently of cache eviction. Require a value at least that recent on every answering path, including any client cache. An unversioned response needs bypass or validation. A timeout is a loss of availability. The minimum cannot recover a lost acknowledged write or ensure exposure to another actor’s later revocation. A linearizable read covers a revocation completed before the read began. If action and check must be indivisible, combine them as in 05.12.

- S10 · PostgreSQL Global Development Group, [Log-Shipping Standby Servers](https://www.postgresql.org/docs/18/warm-standby.html) — 18, §26.2.8, `remote_apply`. Also inspected the [rolling manual](https://www.postgresql.org/docs/current/warm-standby.html). A synchronous standby can confirm receipt or persistence before a query would see the transaction. The remote-apply setting waits for replay on the selected synchronous standbys. It says nothing about other replicas or application caches.

- S14 · Jepsen, [Linearizability](https://jepsen.io/consistency/models/linearizable) — Formally. Expository model. A legal sequential history must preserve real-time order where one operation finished before another began. Overlapping operations can still be placed in either legal order. See S25 for the original treatment.

- S17 · Microsoft, [Manage consistency in Azure Cosmos DB](https://learn.microsoft.com/en-us/azure/cosmos-db/how-to-manage-consistency#utilize-session-tokens) — Utilize session tokens. The SDK tracks session state. If requests move between web servers, the relevant partition’s token must reach the client doing the later read. An unrelated application cache can answer without asking that client.

- S26 · Microsoft, [Consistency levels in Azure Cosmos DB](https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels#session-consistency) — Session consistency. The service treats a token as a minimum, allowing later data. It need not reproduce the exact earlier version. S17 and S26 are one provider’s contract. The numeric address revision is an application example. No comparison or parsing of opaque Cosmos DB tokens is intended.

- S33 · Doug Terry, [Replicated Data Consistency Explained Through Baseball](https://www.microsoft.com/en-us/research/wp-content/uploads/2013/12/ConsistencyAndBaseballCACMAccepted.pdf) — §2, Read My Writes. The author’s manuscript describes a client reading its own effect or a subsequent replacement. It distinguishes this from monotonic reads, which concern versions the client already observed. The editorial check changes both the actor and the freshness requirement.

- S34 · Meta Engineering, [Cache made consistent](https://engineering.fb.com/2022/06/08/core-infra/cache-made-consistent/) — 2022, Defining cache invalidation and cache consistency. Engineering report, opening race and eviction caveat. A reply started before the mutation can arrive after an invalidation and replace newer data. Eviction can erase the cache’s knowledge of the newer version. That motivates retaining evidence of the write outside the cache. I derived the session design for this exercise. Meta describes a different implementation.

- S41 · Martin Kleppmann, [Distributed Systems](https://www.cl.cam.ac.uk/teaching/2526/ConcDisSys/dist-sys-notes.pdf) — Cambridge, Michaelmas 2025/26, slides 102–104 and 121–124. The managing editor suggested this cross-check, which I verified in the course notes. Slides 102–104 explain why the same client may read a later replacement and how quorum overlap can expose a prior write. Slides 121–124 separate linearizable reads and unconditional writes from compare-and-swap. The former still permit both clients to overwrite one another in 05.12. This is separate public writing by one B13 author.

## 05.09 · Which cost changes?

The same tenant always goes to one shard under the initial routing rule. Four distinct destinations give an average of 4,000 ÷ 4 = 1,000 additional writes per second each. A single device producing 3,500 gives a lower bound of 3,500 on the busiest destination even before background traffic. The example assumes deliberate placement on separate shards. Four logical keys could otherwise share hardware.

For a fixed tenant and device, ordered timestamps support a backward scan. Assume unique, non-null times per device or add an event ID to break ties. Compare the observed query plan and latency with insert throughput and index storage. An index can reduce rows inspected without changing the destination of a write. After splitting by event, each shard can contribute up to 20 candidates to a global top 20. A row outside its local top 20 already has 20 ahead of it. Four shards therefore need at most 80 candidates under one total ordering and consistent input.

- S9 · Martin Kleppmann and Chris Riccomini, [Designing Data-Intensive Applications](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch06.html) — 2nd ed., ch. 6 opening, also [ch. 4](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch04.html) and [ch. 7](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch07.html) openings. B13. Public openings only. Chapter 4 ties storage choices to workload, chapter 6 describes copies for locality and resilience, and chapter 7 explicitly derives distribution of subsets from size or write limits and distinguishes those subsets from copies. The chapter 6 contents list names lag but provides no protocol, so it is absent from 05.08’s evidence. No inference about indexes was drawn from the contents list.

- S11 · AWS, [Amazon Keyspaces write sharding](https://docs.aws.amazon.com/keyspaces/latest/devguide/bp-partition-key-sharding.html) — compound partition keys and calculated values. The Keyspaces guide derives a routing suffix from a value known at lookup time. A broad query must enumerate suffixes and merge results. Balanced traffic is conditional on the keys and their frequencies. The local B-tree is a separate hypothetical storage choice. Keyspaces supplies only the routing example.

- S35 · PostgreSQL Global Development Group, [Indexes](https://www.postgresql.org/docs/18/indexes-intro.html) — 18, §11.1 and §§[11.3](https://www.postgresql.org/docs/18/indexes-multicolumn.html)–[11.4](https://www.postgresql.org/docs/18/indexes-ordering.html). Maintaining an index adds work to writes. Equality on leading B-tree columns restricts the range, backward scans can reverse order, and a matching order can avoid sorting the full candidate set before a limit. The planner still chooses the plan. Twenty returned rows need not mean twenty physical reads.

## 05.10 · A timeout has two histories

If the courier received nothing, key K creates a pickup. If the courier committed but the reply vanished, K must recover the original outcome. Serialize the caller/key decision and booking together so concurrent attempts cannot both pass an independent check. Recording only a warehouse key cannot constrain the courier. Assume a provider lookup or manual reconciliation after expiry. Two intentional identical bookings show why a content hash alone fails.

- S12 · AWS, [Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — nested calls, side effects and Jitter. The Builders’ Library discussion covers ambiguous side effects, repeated calls at different depths and correlated backoff. It recommends concentrating retries where practical and spreading them over time. Its example uses the word “retries” loosely, so 05.11 specifies total attempts including each first call.

- S13 · Malcolm Featonby, [Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — caller identifiers, Late arriving requests and Same client request ID, different intent. The author describes caller-scoped request identifiers, atomic mutation and token recording, responses that preserve the operation’s meaning, late arrivals and mismatched input. EC2’s retention policy depends on resource lifetime. The courier must define its own window.

- S36 · Stripe, [Idempotent requests](https://docs.stripe.com/api/idempotent_requests) — API v1, execution and key removal. API v1 stores the outcome after execution starts, including some failures. Removed keys can be treated as new, and different parameters under a retained key are rejected. The documented removal threshold is at least 24 hours. An unchanged retry can reproduce a failure. This provider-specific contract is why the case promises an existing confirmation only after a booking actually committed.

## 05.11 · How much work survives?

Three outer attempts × three middle attempts × three inner attempts = 27 possible calls, assuming one nested call per attempt, no cancellation and persistent retryable failure. One retry owner gets 3 × 1 × 1 = 3. This is a calculated maximum. No traffic was measured. Deadlines should reduce it further. S12 explains timing and side effects. S23 adds the shared budget that a per-request cap lacks. Rejecting invalid work remains appropriate even at low load.

- S23 · Mike Ulrich, [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) — Retries and Deadline propagation. Google’s operational account explains multiplication across layers, process-wide retry limits and permanent error handling. The deadline example shows a downstream server doing work after its upstream caller has given up. Passing the remaining deadline helps only if downstream components honor it.

## 05.12 · What did the shared replica agree to?

For three fixed replicas, any two sets of two intersect because 2 + 2 > 3. Let both clients read free before either write. A and B acknowledge Kim, then B and C acknowledge Jo. B can store both updates in sequence. Even individually linearizable reads and unconditional writes allow that history. The caller needs an indivisible test and transition with a response that says which claim succeeded. This trace needs no network split. Two disjoint majorities cannot form across a fixed split.

A second argument covers loss of contact. The isolated side cannot distinguish a free space from a confirmed remote claim. Requiring it to confirm whenever free rules out always saying “taken.” Defer when authority is unreachable. The depot check changes the invariant through disjoint ownership. Reissuing a lost permit or transferring rights would need a separate protocol.

- S24 · Seth Gilbert and Nancy Lynch, [Perspectives on the CAP Theorem](https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf) — p. 3, partition argument. The paper’s proof sketch constructs indistinguishable histories across a partition for an atomic read/write object. Its argument informs the availability trade-off. The parking example adapts that reasoning to a conditional operation with explicit success semantics.

- S25 · Maurice Herlihy and Jeannette Wing, [Linearizability](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/linearizability.pdf) — 1990, definition L1–L2, PDF p. 7. The definition allows pending invocations to be completed where appropriate and requires a legal sequential account respecting precedence. The definition constrains operation histories regardless of replica count. A missing reply alone does not establish that the operation failed.

- S37 · Apache Cassandra, [Dynamo](https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html) — Data Versioning and Picking Consistency Levels. The documentation describes overlapping responder sets and per-column timestamp conflict resolution. Visibility of a completed write to a later quorum read does not make an earlier check part of the following write. The illustration concerns ordinary unconditional writes only. Other operations can have different contracts.

- S38 · etcd, [etcd API](https://etcd.io/docs/v3.6/learning/api/) — v3.6, Transaction, [Strict serializability](https://etcd.io/docs/v3.6/learning/api_guarantees/) and [Network partition](https://etcd.io/docs/v3.6/op-guide/failures/). A transaction’s comparisons and selected branch form one atomic decision. The key-value API supplies real-time ordering. During a split the majority can elect a leader while the minority cannot accept writes. The example assumes every booking uses the same key and checks the success branch. An acknowledgment lost after commit still needs reconciliation. Watches and stale read modes do not substitute for the decision.

## 05.13 · Two local commits and two lost replies

The business update and outbox row either both commit or neither does. Eventual delivery still assumes a recovering relay, a working route to a durable destination and retries. Losing a publish confirmation can duplicate sends. Losing a consumer acknowledgment can repeat a delivery. For each subscriber, retain the stable event ID and business effect in one transaction through the replay horizon. A rollback must remove both. Two distinct event IDs for the same business intention would need a business uniqueness rule.

- S15 · Chris Richardson, [Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Solution and relay failure. The pattern records publication intent in the business transaction and places delivery in a separate relay. A crash between publishing and recording success can repeat delivery. Ordering between different events is a separate requirement left open here.

- S19 · Chris Richardson, [Idempotent consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Solution, processed message table. A subscriber can insert the message identity under a uniqueness constraint in the same transaction as the change. A duplicate attempt fails that insert. The local database cannot retract an email.

- S39 · RabbitMQ, [Reliability Guide](https://www.rabbitmq.com/docs/reliability) — Data Safety on the Publisher Side and Data Safety on the Consumer Side. The broker guide independently describes confirmations lost in transit and possible redelivery after a consumer failure. The section “Ensuring that Messages are Routed” and [RabbitMQ’s confirmation guide](https://www.rabbitmq.com/docs/confirms), “When Will Published Messages Be Confirmed by the Broker?”, expose a trap. An unroutable publication may still receive a positive confirm. For a mandatory publication, the return precedes the confirm. Ruling out an empty route still cannot tell you that the intended subscriber is bound. Verify the destination and durability assumptions independently. Even a correctly routed confirmation cannot establish that the recipient completed its own work.

## 05.14 · Recovery has its own failure modes

The train and hotel example is inherited. A timed hold and a lost reply distinguish rejection, unknown outcome and an expired option. Assume status by request key, an atomic provider check on ticket issuance, and permission to cancel an unpaired room. A timeout during ticket issuance must itself be resolved before treating the hold as unused. If an alternative room or a fee requires customer approval, pause for that decision. S13 explains how repeatable provider commands can work. No provider policy has been verified for this invented itinerary.

- S16 · Chris Richardson, [Saga](https://microservices.io/patterns/data/saga.html) — Solution and Resulting context. In a service architecture each participant commits locally. Concurrent work can observe intermediate state. Reliable coordination needs a way to publish the next step, connecting this lesson to 05.13. The pattern does not supply isolation.

- S20 · Microsoft, [Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) — Solution and Problems and considerations. The guidance emphasizes preserving enough information to resume failed compensation, repeating commands safely and escalating when automatic recovery is impossible. It also permits a business alternative such as a substitute booking. Cancellation in the example is an assumed policy.

- S40 · Hector Garcia-Molina and Kenneth Salem, [Sagas](https://www.cs.princeton.edu/techreports/1987/070.pdf) — 1987 technical report, pp. 2–3 and §2. Princeton CS-TR-070-87. A series of interleavable transactions needs a semantic remedy for partial completion. Restoring an old count could overwrite another person’s intervening reservation. Section 2 discusses retaining compensation parameters. The database setting and initial assumptions about compensation failure differ from independent providers. S20 supplies the operational qualification. The indexed university PDF worked after direct access failed.

## Access notes and open coverage

The supplied book assignments were B12–B17. For B12 and B17 I used the authors’ public companion materials. For B13–B16 I used only the publisher openings or excerpts identified above, with B14 specifically the third edition. No complete book was reviewed. The [Domain Language reference landing page](https://domainlanguage.com/ddd/reference/) was unavailable through direct opening. S2 was readable through indexed publisher text. The attempted [Princeton course link for Sagas](https://www.cs.princeton.edu/courses/archive/fall13/cos518/papers/sagas.pdf) and [Cornell course link for the snapshot isolation paper](https://www.cs.cornell.edu/lorenzo/papers/cahill08serializable.pdf) did not open. S40 and S31 respectively supplied the passages. The original book overview and navigational previews are identified under S6 and S9. Search snippets were not used as evidence.

The three targeted gaps fit existing decisions. The editor proposed a fourth question about replacing a paused writer. The managing editor tested it below as an extension to 05.12. It keeps the original 14 decisions intact.

## When the old owner resumes

**Can one elected owner still overwrite another owner’s work?** An export worker has a time-limited right to publish. It prepares Monday’s file and pauses. Its lease expires. A second worker acquires the next lease and publishes Tuesday’s file. Monday’s worker wakes up and replaces the file. The election can be entirely correct.

**Where should the check run?** Give each new holder a strictly increasing generation number. At the destination, atomically compare the incoming generation with the highest accepted generation for this export, record the new maximum and publish the file. After generation 12 has published, reject 11. Checking the lease only in the worker leaves room for a pause or delayed message between check and effect.

**Reverse the order.** Generation 12 has been granted but the destination has seen only 10. Can it reject 11 on that evidence alone? No. A high-water mark prevents going backwards after a newer write reaches the destination. If the promise starts at handover, make installing the new generation at the destination part of that handover, or use a store that checks current authority atomically with publication. Repeated work within one generation raises a separate question about idempotency in 05.10.

**Managing editor’s sources, 15 December 2026**

- Mike Burrows, [The Chubby lock service for loosely-coupled distributed systems](https://www.usenix.org/legacy/events/osdi06/tech/full_papers/burrows/burrows.pdf#page=5), OSDI 2006, §2.4, “Locks and sequencers”. A protected server can validate a sequencer or compare against the latest it has seen. A lock delay reduces some risk for older servers. The paper explicitly calls the latter imperfect. The [older Google archive link](https://research.google.com/archive/chubby-osdi06.pdf) failed, so I used the USENIX copy.
- Martin Kleppmann, [How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html), 2016, “Making the lock safe with fencing”. The storage service has to reject older tokens. The export example and reversed arrival order are our derivation. No assessment of a specific lock product follows.
- AWS, [Leader election in distributed systems](https://aws.amazon.com/builders-library/leader-election-in-distributed-systems/), “How Amazon elects a leader” and “Best practices for leader election”. Pauses can outlast a lease. Frequent checks reduce the chance of acting late. They do not prove that downstream work was accepted under valid authority. This practitioner guidance also distinguishes harmless duplicated effort from conflicting effects.
