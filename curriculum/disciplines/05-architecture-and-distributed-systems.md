# 05 · Architecture and distributed systems

When two components disagree, whose answer counts? Start with what a caller can observe. Trace which component enforces each rule, then interrupt the exchange just before the reply.

## 05.01 · Quality attribute scenarios

**Can checkout pass its speed test while orders pile up?**

**Decision.** A retailer expects 600 valid, prepaid orders per second for ten minutes. A queue can acknowledge receipt immediately. Increasing processing capacity costs more. Which result counts as checkout?

**Reasoning.** Suppose 99% of shoppers must receive confirmation of a durably recorded order within two seconds of submission. Count errors and timeouts as misses. Starting empty, workers completing 500 orders per second fall behind by 100 every second. At the end, 60,000 orders remain. Even two seconds later, at most 301,000 of 360,000 have finished. We needed 356,400. If customers accept a durable receipt and later confirmation, specify a second deadline for that confirmation. Otherwise find the bottleneck and test added capacity.

**Check.** A restore finishes in four minutes but loses yesterday’s records. What did the test miss? Set separate limits on downtime and lost history.

**Evidence.** [S1] [S27] · [Notes](../../research/sources/05/README.md#0501--what-did-the-shopper-receive)

## 05.02 · Bounded contexts

**When a customer leaves a company, whose account closes?**

**Decision.** Billing sends one invoice to Acme. Support grants help to Ana and Bo at Acme. A shared customer ID would simplify joins. Ana moves to another employer.

**Reasoning.** With only Acme’s ID, revoking Ana’s access also removes Bo’s. With one billing customer per person, two contacts can receive separate invoices for one debt. Define each model’s bounded context, the scope in which its terms have a consistent meaning. Billing owns the legal account. Support owns contacts and their dated entitlements. End Ana’s link to Acme while preserving her case history. Both models can live in one application. A shared ID works for rules that really do apply to the entire account.

**Check.** Sales requests three bundles. Can the warehouse ship three cartons? Only if the agreed conversion for this product is one carton per bundle.

**Evidence.** [S2] [S3] · [Notes](../../research/sources/05/README.md#0502--identity-and-authority)

## 05.03 · Dependency inversion

**Can a refund rule run after the database session closes?**

**Decision.** A refund depends on the purchase date and the number of earlier returns. The new storage library fetches returns only when accessed. Should the rule keep a session open or change its inputs?

**Reasoning.** Fetch the purchase, close the session, then ask for the return count. The calculation now fails before it can apply a single rule. Hiding that record behind an interface still leaves the hidden lookup. If the facts are cheap, have an adapter load them and pass plain values. If only disputed claims need an expensive lookup, let the refund module define a return-count interface. The rule calls outward, but the adapter imports the rule’s definition. If both facts must reflect one instant, load them from the same database snapshot.

**Check.** A scheduler needs one consistent time across a batch. Is an injectable clock enough? Two calls could straddle midnight. Read it once and pass that instant to every calculation.

**Evidence.** [S4] [S28] · [Notes](../../research/sources/05/README.md#0503--the-dependency-that-survived-the-interface)

## 05.04 · Transaction scripts and domain models

**Should borrowing and renewal share the same limit check?**

**Decision.** A library allows three active loans. A member has three. A developer wants to replace two transaction scripts, one procedure per request, with a single “at limit” guard.

**Reasoning.** The guard rejects both operations. Borrowing would raise the count to four. Renewing an existing loan leaves it at three and is allowed. Share a calculation over the proposed state. If that is the only rule, both scripts can call a function. Now suppose renewing also consumes an allowance and can displace a waiting reader. A domain model can keep the loan, queue and permitted transitions together. Moving fields into objects while scripts still change them independently leaves the same risk.

**Check.** Five imports repeat a date parser. What state changes must stay together? None so far. Extract the parser.

**Evidence.** [S5] [S29] · [Notes](../../research/sources/05/README.md#0504--a-false-common-rule)

## 05.05 · Deployment boundaries and coupling

**Which split would keep month-end reports from stopping checkout?**

**Decision.** A six-person team releases pricing and ordering together most weeks. A report in the same process exhausts memory at month end. The team can separate either pricing or reporting.

**Reasoning.** Splitting pricing adds a network call and leaves reports competing for checkout memory. Keep pricing modular and move reporting to a worker with its own memory limit and a capped connection pool. Reserve enough memory for checkout and run both together. If the worker runs out of memory, orders should continue. If order latency still spikes while disk queues grow, investigate the shared database. One report can saturate storage. Separate processes cost monitoring effort and isolate only the resources actually separated.

**Check.** Two services deploy together because one reads the other’s private tables. What would let them release independently? Replace direct table access with a supported contract. Test both old and new consumers against every producer version they can encounter during rollout.

**Evidence.** [S6] [S7] [S18] [S30] · [Notes](../../research/sources/05/README.md#0505--the-remaining-shared-resource)

## 05.06 · Optimistic concurrency control

**Can two editors both pass the revision check and still lose work?**

**Decision.** Two reviewers open revision 12 of a contract. Edits take twenty minutes and conflicts are rare. Each checks that the current revision is 12 before saving.

**Reasoning.** Both checks can finish before either save. The second unconditional write then erases the first. Instead, make each update match both contract ID and revision 12 and advance the revision in that same statement. Under PostgreSQL Read Committed, a competing update waits and rechecks the condition after the winner commits revision 13. Zero rows match. Preserve the draft, reload and reconcile or report deletion. Every writer must advance the revision without reusing old values. Retrying the old draft with revision 13 silently defeats the protection.

**Check.** Thousands of independent increments hit one counter. Must each caller reload it? Apply each increment atomically to the current value. Repeated delivery of one increment still needs separate handling.

**Evidence.** [S5] [S8] [S22] · [Notes](../../research/sources/05/README.md#0506--the-point-of-comparison)

## 05.07 · Transaction isolation and write skew

**How can two approved expenses exceed a budget?**

**Decision.** A project has €100 left. Two reviewers concurrently approve different €70 requests. Each transaction reads the approved total, checks the limit and marks only its own request approved.

**Reasoning.** Under snapshot isolation, each transaction reads a fixed view. Both can see €100 available. Their writes touch different rows, so even a revision check on each request can let both commit. The project is €40 over budget. This is write skew. In either serial order the second reviewer would find €30 left. Require a serializable outcome, equivalent to running one transaction at a time. Every approval and budget change must check the limit and write within such a transaction. On serialization failure retry the entire decision, including the sum. A lock acquired after taking a fixed snapshot can still leave the calculation stale.

**Check.** Two people claim the same numbered seat. Can the database enforce this directly? Make the performance and seat IDs mandatory and their pair unique among current reservations.

**Evidence.** [S8] [S21] [S31] [S32] · [Notes](../../research/sources/05/README.md#0507--two-correct-row-updates)

## 05.08 · Replication lag and read-your-writes

**Why does an old address return after every replica catches up?**

**Decision.** The primary confirms address revision 8. The next request returns 7. A replica is a separate database copy. A cache can answer without consulting either database. Which one supplied 7?

**Reasoning.** Trace which cache entry or database snapshot answered the request. A replica may have received revision 8 but still show 7 until it applies the change, a step called replay. Wait for replay or use a primary that retains the write.

Now suppose every replica already showed 8 when the request hit the cache. An earlier read fetched 7 before the save. The save cleared the cache, then the delayed read put 7 back. Waiting for replay cannot fix that hit. For read-your-writes, carry the editor’s minimum revision for this address across requests. Bypass older cache entries and require a database copy at revision 8 or later. If none is reachable, report the delay.

**Check.** Approval 8 was revoked at 9. Does a minimum of 8 suffice? It still admits 8. To include revocations completed before a check begins, use a linearizable read, effective at one instant during the check. If approval must hold when acting, check and act atomically.

**Evidence.** [S10] [S14] [S17] [S26] [S33] [S34] [S41] · [Notes](../../research/sources/05/README.md#0508--ask-which-copy-answered)

## 05.09 · Partitioning, indexes and workload skew

**Will an index fix the busiest shard?**

**Decision.** A telemetry store assigns each tenant to one shard, a database holding part of the data. One tenant sends 4,000 of 8,000 readings per second. Most queries ask for one device’s latest 20 readings. Should the team index each shard or change routing?

**Reasoning.** If slow reads dominate, try a local B-tree index ordered by tenant, device, time and a unique event ID to break ties. It can scan backward for that pair and stop at 20. Each insert must maintain it. All 4,000 writes still reach one shard. If writes are the bottleneck, split that tenant across four shards by device hash. An even split adds 1,000 writes per shard, but measure actual rates. A device lookup still targets one shard. A tenant report now combines four results.

**Check.** One device sends 3,500 readings per second. More device buckets? That device still maps to one. Splitting by event spreads its writes but forces even the latest-20 query to merge results.

**Evidence.** [S9] [S11] [S35] · [Notes](../../research/sources/05/README.md#0509--which-cost-changes)

## 05.10 · Partial failure and idempotency

**Did the courier book a pickup before the connection dropped?**

**Decision.** A warehouse times out while booking a pickup. Skipping a retry risks a missed collection. A fresh booking risks two fees.

**Reasoning.** A lost request and a lost confirmation look identical. Before sending, persist one key for the intended pickup. The courier makes the caller and key pair unique and commits it with the booking, details and confirmation in one transaction. If the first request vanished, the retry creates the pickup. If only the reply vanished, the same key returns the existing confirmation. Reject changed details under that key. After the courier forgets it, a delayed retry can book again. Reconcile with the courier before resubmitting outside the retention window.

**Check.** A customer wants two identical trips. Can a hash of the details identify retries? It would collapse both trips into one. Assign each intention a separate key.

**Evidence.** [S12] [S13] [S36] · [Notes](../../research/sources/05/README.md#0510--a-timeout-has-two-histories)

## 05.11 · Retry amplification and overload

**How can one timed-out request keep a database busy?**

**Decision.** Three nested layers each make up to three attempts per call, including the first. A database slows under load. Each team proposes adding random delays while keeping its retries.

**Reasoning.** One failed request can trigger three middle calls per outer attempt and three database calls per middle call. That is up to 27 database calls. Random delays, called jitter, spread attempts out without reducing that maximum. With one retrying layer and the same three-attempt limit, at most three calls reach the database. Retry only transient failures that are safe to repeat. Pass the deadline downstream and enforce it there. Otherwise work can continue after callers give up. Skip attempts unlikely to finish and cap retries across requests.

**Check.** A batch gets a validation error for every attempt. Would a longer deadline help? The input must change. Isolate the invalid records.

**Evidence.** [S12] [S23] · [Notes](../../research/sources/05/README.md#0511--how-much-work-survives)

## 05.12 · Linearizability, quorums and availability

**Can two majorities sell the same parking space?**

**Decision.** Two regions each read “free” before either writes. Each promises the space once it has a quorum of acknowledgments, here two of three replicas accepting an unconditional booking.

**Reasoning.** A and B accept Kim. Then B and C accept Jo. Even on a healthy network, B can accept both writes. Choosing a winner later leaves two confirmations. Require a linearizable “claim if free” operation that takes effect at one instant between request and reply. The second claim finds the space taken. In etcd, test the space key and record a claim ID in one transaction. Confirm only if the condition succeeded. If the reply vanishes, reconcile by claim ID. A region cut off from the majority must defer claims.

**Check.** Two disconnected depots each hold ten distinct numbered permits. Can both issue permits? Yes, if each issues its own only once. An exhausted depot must wait even if the other has spare permits.

**Evidence.** [S14] [S24] [S25] [S37] [S38] [S41] · [What if the old owner resumes writing?](../../research/sources/05/README.md#when-the-old-owner-resumes) · [Notes](../../research/sources/05/README.md#0512--what-did-the-shared-replica-agree-to)

## 05.13 · Atomic publication and message delivery

**How can a paid order disappear from fulfillment?**

**Decision.** A service records payment and publishes a fulfillment event. The database and broker cannot share a transaction. Which write goes first?

**Reasoning.** Commit first and a crash can lose the event. Publish first and fulfillment can act on a payment that rolls back. Commit the payment record and a pending event together in an outbox. A relay retries that event until it can verify durable acceptance by the intended queue. RabbitMQ can confirm even an unroutable message, so check routing too.

A lost reply can lead to another send. Reuse the event ID. Fulfillment records that ID under a uniqueness constraint and creates the work item in one transaction before acknowledging delivery. Retain the ID as long as replay is possible.

**Check.** A consumer sends an external email before recording success. Does its local transaction prevent duplicates? A crash can leave only the email sent. Use provider deduplication or accept repeats.

**Evidence.** [S15] [S19] [S39] · [Notes](../../research/sources/05/README.md#0513--two-local-commits-and-two-lost-replies)

## 05.14 · Sagas and compensating actions

**Should a travel service release a seat when the hotel times out?**

**Decision.** A train hold expires at noon. Issued tickets are nonrefundable. At 11:58 the hotel stops responding. The room may already be booked.

**Reasoning.** A saga coordinates separate commits that others can observe. Persist each request key before sending and record outcomes. On confirmed hotel rejection, release the seat. On timeout, check the booking by key. If confirmed, ask the railway to issue against a valid hold.

Suppose the railway issues at 11:59 but its reply vanishes. At noon, resolve issuance by key before cancelling anything. Only if the hold expired unused should we cancel the room under its actual terms. Cancellation can cost money or fail. Retry safely and flag unresolved bookings for review.

**Check.** A parcel already left the depot. Does restoring yesterday’s order row reverse shipment? Request interception or a return and track that outcome separately.

**Evidence.** [S13] [S16] [S20] [S40] · [Notes](../../research/sources/05/README.md#0514--recovery-has-its-own-failure-modes)

## Sources

The cases, quantities, decisions and checks are teaching examples. Sources document mechanisms or offer design advice. The [research notebook](../../research/sources/05/README.md) records the assumptions, derivations and limits of each source.

- S1 · Len Bass, Paul Clements and Rick Kazman, [Software Architecture in Practice](https://www.informit.com/content/images/9780321815736/samplepages/0321815734.pdf) — 3rd ed., §4.4, pp. 68–69.
- S2 · Eric Evans, [Domain-Driven Design Reference](https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf#page=9) — 2015, Bounded Context and Context Map.
- S3 · Martin Fowler, [Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — shared concepts and translation.
- S4 · Robert C. Martin, [The Clean Architecture Dependency Rule](https://www.informit.com/articles/article.aspx?p=2832399) — Crossing Boundaries and Which Data Crosses the Boundaries.
- S5 · Martin Fowler, [Patterns of Enterprise Application Architecture catalog](https://martinfowler.com/eaaCatalog/) — Transaction Script, Domain Model and Optimistic Offline Lock.
- S6 · Mark Richards and Neal Ford, [Fundamentals of Software Architecture](https://www.oreilly.com/library/view/fundamentals-of-software/9781098175504/ch07.html) — 2nd ed., ch. 7 opening.
- S7 · Martin Fowler, [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) — service overhead and unstable boundaries.
- S8 · PostgreSQL Global Development Group, [Transaction Isolation](https://www.postgresql.org/docs/18/transaction-iso.html) — 18, §§13.2.1–3.
- S9 · Martin Kleppmann and Chris Riccomini, [Designing Data-Intensive Applications](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch06.html) — 2nd ed., ch. 6 opening, also [ch. 4](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch04.html) and [ch. 7](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch07.html) openings.
- S10 · PostgreSQL Global Development Group, [Log-Shipping Standby Servers](https://www.postgresql.org/docs/18/warm-standby.html) — 18, §26.2.8, `remote_apply`.
- S11 · AWS, [Amazon Keyspaces write sharding](https://docs.aws.amazon.com/keyspaces/latest/devguide/bp-partition-key-sharding.html) — compound partition keys and calculated values.
- S12 · AWS, [Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — nested calls, side effects and Jitter.
- S13 · Malcolm Featonby, [Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — caller identifiers, Late arriving requests and Same client request ID, different intent.
- S14 · Jepsen, [Linearizability](https://jepsen.io/consistency/models/linearizable) — Formally.
- S15 · Chris Richardson, [Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) — Solution and relay failure.
- S16 · Chris Richardson, [Saga](https://microservices.io/patterns/data/saga.html) — Solution and Resulting context.
- S17 · Microsoft, [Manage consistency in Azure Cosmos DB](https://learn.microsoft.com/en-us/azure/cosmos-db/how-to-manage-consistency#utilize-session-tokens) — Utilize session tokens.
- S18 · Microsoft, [Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Solution, connection pools.
- S19 · Chris Richardson, [Idempotent consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — Solution, processed message table.
- S20 · Microsoft, [Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) — Solution and Problems and considerations.
- S21 · PostgreSQL Global Development Group, [Data Consistency Checks at the Application Level](https://www.postgresql.org/docs/18/applevel-consistency.html) — 18, §§13.4.1–2.
- S22 · Microsoft, [Handling Concurrency Conflicts](https://learn.microsoft.com/en-us/ef/core/saving/concurrency) — EF Core, version predicate and Resolving concurrency conflicts.
- S23 · Mike Ulrich, [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) — Retries and Deadline propagation.
- S24 · Seth Gilbert and Nancy Lynch, [Perspectives on the CAP Theorem](https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf) — p. 3, partition argument.
- S25 · Maurice Herlihy and Jeannette Wing, [Linearizability](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/linearizability.pdf) — 1990, definition L1–L2, PDF p. 7.
- S26 · Microsoft, [Consistency levels in Azure Cosmos DB](https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels#session-consistency) — Session consistency.
- S27 · AWS, [Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) — The duplicitous nature of queues.
- S28 · Alistair Cockburn, [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture) — Stage 3, mock database.
- S29 · Martin Fowler, [Anemic Domain Model](https://martinfowler.com/bliki/AnemicDomainModel.html) — mapping costs and domain logic.
- S30 · Ham Vocke, [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) — Contract Tests, fig. 9.
- S31 · Michael J. Cahill, Uwe Röhm and Alan D. Fekete, [Serializable Isolation for Snapshot Databases](https://people.eecs.berkeley.edu/~kubitron/courses/cs262a-F13/handouts/papers/p729-cahill.pdf) — 2008, fig. 1 and §§2.1–2.
- S32 · PostgreSQL Global Development Group, [Constraints](https://www.postgresql.org/docs/18/ddl-constraints.html) — 18, §5.5, Unique Constraints.
- S33 · Doug Terry, [Replicated Data Consistency Explained Through Baseball](https://www.microsoft.com/en-us/research/wp-content/uploads/2013/12/ConsistencyAndBaseballCACMAccepted.pdf) — §2, Read My Writes.
- S34 · Meta Engineering, [Cache made consistent](https://engineering.fb.com/2022/06/08/core-infra/cache-made-consistent/) — 2022, Defining cache invalidation and cache consistency.
- S35 · PostgreSQL Global Development Group, [Indexes](https://www.postgresql.org/docs/18/indexes-intro.html) — 18, §11.1 and §§[11.3](https://www.postgresql.org/docs/18/indexes-multicolumn.html)–[11.4](https://www.postgresql.org/docs/18/indexes-ordering.html).
- S36 · Stripe, [Idempotent requests](https://docs.stripe.com/api/idempotent_requests) — API v1, execution and key removal.
- S37 · Apache Cassandra, [Dynamo](https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html) — Data Versioning and Picking Consistency Levels.
- S38 · etcd, [etcd API](https://etcd.io/docs/v3.6/learning/api/) — v3.6, Transaction, [Strict serializability](https://etcd.io/docs/v3.6/learning/api_guarantees/) and [Network partition](https://etcd.io/docs/v3.6/op-guide/failures/).
- S39 · RabbitMQ, [Reliability Guide](https://www.rabbitmq.com/docs/reliability) — routing and consumer safety, and [Publisher Confirms](https://www.rabbitmq.com/docs/confirms) — when the broker confirms a publication.
- S40 · Hector Garcia-Molina and Kenneth Salem, [Sagas](https://www.cs.princeton.edu/techreports/1987/070.pdf) — 1987 technical report, pp. 2–3 and §2.
- S41 · Martin Kleppmann, [Distributed Systems](https://www.cl.cam.ac.uk/teaching/2526/ConcDisSys/dist-sys-notes.pdf) — Cambridge, Michaelmas 2025/26, slides 102–104 and 121–124.
