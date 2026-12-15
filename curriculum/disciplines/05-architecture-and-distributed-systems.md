# 05 · Architecture and distributed systems

Choose component boundaries by asking which rules change together and which failures must stay apart. For each data guarantee, identify who can observe it, what enforces it and what happens when communication fails.

## 05.01 · Quality attribute scenarios

**How would you prove that checkout survives a traffic surge?**

**Decision.** A retailer expects 600 orders per second during a sale. Engineers can fund either a larger database or a queue. The requirement says only that checkout must stay fast.

**Reasoning.** A queue can acknowledge receipt while shoppers wait minutes for confirmation. Test both designs with ten minutes of valid, in-stock orders at the forecast rate and payments preapproved. Require confirmation of a durably recorded order within two seconds for 99% of submissions. Count errors and timeouts as misses. If workers finish only 500 orders per second, the backlog grows by 60,000 orders during the test. Find the bottleneck before buying capacity.

**Check.** A restore test finishes in four minutes but loses yesterday’s records. What was missing? Set separate limits for time to restore service and how much recent data may be lost.

**Evidence.** [S1]

## 05.02 · Bounded contexts

**Should every team use the same definition of a customer?**

**Decision.** Billing identifies one customer per legal entity. Support treats every person entitled to assistance as a customer. A single company can have hundreds of contacts.

**Reasoning.** A bounded context is where a model’s terms and rules have consistent meanings. If Support identifies people by billing account number, two contacts at one company become indistinguishable. Give each contact an identity and link contacts to accounts explicitly. Decide who updates those links and reviews entitlements when someone changes employers. Both models can live in one application.

**Check.** A warehouse counts cartons while sales counts bundles. Can both use a quantity of three? Only if the unit travels with the number and a product-specific conversion tells the warehouse how many cartons to ship.

**Evidence.** [S2] [S3]

## 05.03 · Dependency inversion

**Why does changing a storage library break refund calculations?**

**Decision.** Refund eligibility depends on purchase dates and prior returns. The calculation accepts database records whose methods load additional data. A storage upgrade changes when those methods work.

**Reasoning.** Reading a return count requires a live database session. Let a storage adapter fetch the facts and pass plain values to the rule. If the rule must look up returns itself, let the refund module define a small interface that the adapter implements. That inverts the dependency. The rule calls the adapter at runtime, yet the adapter depends on definitions owned by the refund module.

**Check.** A scheduling rule reads the machine clock directly. How can tests reproduce midnight? Pass in the evaluation time or supply a controllable clock through an interface the rule defines.

**Evidence.** [S4]

## 05.04 · Transaction scripts and domain models

**When does a straightforward procedure become hard to maintain?**

**Decision.** A library has one procedure per operation. Borrowing, renewing and placing holds each calculate whether a member has reached a limit. Exceptions for research loans now differ across procedures.

**Reasoning.** A transaction script handles one request as a sequence of steps. First establish which differences are intentional. A renewal might leave the loan count unchanged, while borrowing adds one. Extract the shared eligibility calculation and test each operation’s effects. If several operations must keep loan state and eligibility in sync, a domain model can keep that state and the behavior that changes it together.

**Check.** Five imports share a date parser. Do they need a domain model? A shared function handles the duplication. No interacting business rules have surfaced.

**Evidence.** [S5]

## 05.05 · Deployment boundaries and coupling

**Should a six-person team split its application into services?**

**Decision.** Pricing and ordering change together most weeks. A separate report generator exhausts memory at month end and takes ordering down with it.

**Reasoning.** Splitting pricing into a service could add network failures while leaving the team coordinating most releases. Keep pricing and ordering in separate modules within one deployment. Isolate reporting in a worker with a memory limit and a cap on database connections. This costs another process to monitor. Test a month-end run alongside checkout and watch order latency. Even one expensive report query can still saturate shared storage.

**Check.** Two services always deploy together because one reads the other’s private tables. What should change first? Establish a supported data contract and verify that the old reader still works with the new producer.

**Evidence.** [S6] [S7] [S18]

## 05.06 · Optimistic concurrency control

**How can two editors safely update the same contract?**

**Decision.** A reviewer opens revision 12, spends twenty minutes editing and saves after a colleague has committed revision 13. Silent replacement is unacceptable. Conflicts are rare.

**Reasoning.** Optimistic concurrency lets both people edit and detects conflicts at save time. In one statement, update the contract only if its identifier matches and its revision is still 12, advancing the revision on success. A separate check leaves time for another writer to intervene. Here no row matches. Preserve the draft, reload and reconcile changes or report deletion. Every writer must advance the revision when changing protected content.

**Check.** Thousands of workers increment one counter. Should each reload and retry on conflict? If contributions are independent, let the database add each increment to the current value in one atomic update.

**Evidence.** [S5] [S8] [S22]

## 05.07 · Transaction isolation and write skew

**How can two successful transactions leave a shift unstaffed?**

**Decision.** At least one dispatcher must remain on duty. Two dispatchers each see both names on duty in their transaction’s snapshot. Each updates only their own row to sign off.

**Reasoning.** Under snapshot isolation, both transactions can commit because they write different rows. This is write skew. In either one-at-a-time order, the second dispatcher would see only one person left and stay. Require every staffing change to check the rule in a serializable transaction, which preserves that one-at-a-time outcome. On serialization failure, retry the whole transaction, including the count. A shared lock acquired after taking the snapshot can leave the count stale.

**Check.** Two customers claim the same numbered seat. Is a count needed? A unique constraint on performance and seat directly enforces this simpler rule.

**Evidence.** [S8] [S21]

## 05.08 · Replication lag and session guarantees

**Why does a saved address briefly revert to the old one?**

**Decision.** An account service acknowledges changes on the primary database. The next request reads a nearby replica. Most reads tolerate delay, but the person who just edited the address expects to see the change.

**Reasoning.** A replica can receive an update before queries can see it. For read-your-writes, carry a marker for the committed write with the session. Choose a replica that has applied changes through that marker, wait for it to catch up or use the primary while it retains the write. Azure Cosmos DB uses partition-specific session tokens. Pass the relevant token along when requests move between application servers.

**Check.** A colleague needs the latest approval. Does the editor’s token suffice? It sets a minimum version and could miss a later revocation. A linearizable read includes changes completed before the read began.

**Evidence.** [S9] [S10] [S14] [S17] [S26]

## 05.09 · Partitioning and workload skew

**Why did adding database nodes barely improve ingestion?**

**Decision.** A telemetry store distributes records by tenant identifier. One tenant generates half the writes. Most queries fetch one device’s recent readings, and occasional reports scan an entire tenant.

**Reasoning.** Partitioning assigns records to storage groups by key. Hashing spreads distinct tenant keys, but the busiest tenant still sends half the writes to one group. Include a bucket calculated from the device identifier in the key. A device query can compute its bucket. A tenant report must read and combine all buckets for that tenant. Measure the busiest bucket under realistic traffic. Buckets with equal device counts can have very different write rates.

**Check.** One device produces nearly all the traffic. Will more device buckets help? Its identifier still maps to one bucket. Bucketing by event can spread its writes, at the cost of merging results to reconstruct the device’s history.

**Evidence.** [S11]

## 05.10 · Partial failure and idempotency

**Did the courier book a pickup before the connection dropped?**

**Decision.** A courier accepts requests, creates pickups and replies with confirmation numbers. After a timeout, the warehouse must decide whether to retry. Two pickups incur two fees.

**Reasoning.** The request may have been lost, or the reply may have vanished after booking. Reuse one durable key per intended pickup across attempts. To make retries idempotent, the courier records the caller and key atomically with the booking, returns the existing confirmation on replay and rejects changed details under that key. Once the courier forgets a key, a retry could book again. Outside the guarantee, resolve the original request’s status before resubmitting.

**Check.** A customer intentionally books two identical trips. Can a hash of the trip details identify retries? Both trips would have the same hash. Give each intended trip its own key.

**Evidence.** [S12] [S13]

## 05.11 · Retry amplification and overload

**Why did a brief slowdown turn into a prolonged outage?**

**Decision.** Three layers independently make up to three attempts per incoming call, including the first attempt. The database slows down under load. Most client requests expire before the last attempt finishes.

**Reasoning.** Each outer attempt can trigger three middle attempts, each making three database calls. That makes up to 27 calls per request. Expired work competes with new requests and drives more timeouts. Let one layer retry transient failures when repetition is safe. Pass the caller’s deadline downstream, skip attempts unlikely to finish in time and cap retries across requests. Increase and randomize delays between attempts to avoid synchronized bursts.

**Check.** A batch job gets a validation error on every attempt. Would random delays help? The input must change. Stop retrying and isolate the invalid records.

**Evidence.** [S12] [S23]

## 05.12 · Linearizability and availability

**Can both regions independently promise the last parking space?**

**Decision.** Two regions lose contact. Both last saw the same space free. Each must confirm a request if the space is free, and a confirmed reservation must be exclusive.

**Reasoning.** Make “claim if free” one operation. Linearizability means it appears to take effect at one instant between request and response. Once a claim succeeds, later claims must fail until release. A disconnected region cannot tell whether the other already confirmed a booking. Route claims through one owner that enforces the condition atomically. Regions unable to reach it must defer claims, sacrificing availability for that operation. They can still show approximate occupancy.

**Check.** Two disconnected depots each hold ten distinct numbered permits. Can both keep issuing permits? Yes, if each issues its own permits only once. A depot that runs out must wait, even if the other has spare permits.

**Evidence.** [S14] [S24] [S25]

## 05.13 · Atomic publication and message delivery

**How can a paid order disappear from fulfillment?**

**Decision.** A process records payment in a database and then publishes a fulfillment event. It can crash between those actions. The broker and database cannot share a transaction.

**Reasoning.** Publishing first risks shipping an order whose payment record rolls back. Instead, save the payment record and a pending event in an outbox table in one transaction. A relay sends committed events and marks them sent after broker acknowledgment. A crash before marking can cause a repeat. Fulfillment should record the unique event identifier and create the work item in one local transaction, then acknowledge delivery. On replay, the existing identifier prevents a second work item.

**Check.** A consumer sends an external email before recording completion. Is replay safe? The local transaction cannot undo a sent email. Use provider deduplication where available or explicitly tolerate duplicates.

**Evidence.** [S15] [S19]

## 05.14 · Sagas and compensating actions

**What should happen when a hotel rejects a combined travel booking?**

**Decision.** A travel service holds a train seat and then requests a hotel room. Each provider commits independently. The train hold can be released, but an issued ticket is nonrefundable.

**Reasoning.** A saga coordinates local transactions whose intermediate effects others can see. Record progress and provider references so interrupted work can resume. Secure the room before issuing the ticket. On confirmed hotel rejection, release the seat. On timeout, resolve the hotel request’s status. If the hold expires after the hotel accepts, follow the room’s cancellation terms. Each compensation is a new business action that can fail or cost money. Make retries safe and flag unresolved bookings for review.

**Check.** A parcel already left the depot. Can reversing the order record undo shipment? Start a return or interception process and track its outcome separately.

**Evidence.** [S16] [S13] [S20]

## Sources

Scenarios, numbers, design choices and checks are original teaching examples. The references support the mechanisms described. S6 and S9 provide book scope and context. Only the cited public material was consulted.

- S1 · Len Bass, Paul Clements and Rick Kazman, [Software Architecture in Practice, third edition, §4.4](https://www.informit.com/content/images/9780321815736/samplepages/0321815734.pdf) — six parts of a testable quality attribute scenario.
- S2 · Eric Evans, [Domain-Driven Design Reference, Bounded Context](https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf#page=9) — boundaries within which model terms have consistent meanings.
- S3 · Martin Fowler, [Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — mappings between different models of the same concept.
- S4 · Robert C. Martin, [The Clean Architecture Dependency Rule](https://www.informit.com/articles/article.aspx?p=2832399) — source dependencies, runtime calls and interfaces at policy boundaries.
- S5 · Martin Fowler, [Catalog of Patterns of Enterprise Application Architecture](https://martinfowler.com/eaaCatalog/) — transaction script, domain model and optimistic offline lock summaries.
- S6 · Mark Richards and Neal Ford, [Fundamentals of Software Architecture](https://fundamentalsofsoftwarearchitecture.com/) — authors’ overview of architectural characteristics, components and styles.
- S7 · Martin Fowler, [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) — practitioner argument about boundary uncertainty and service overhead.
- S8 · PostgreSQL Global Development Group, [Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — update conditions, snapshots, serialization anomalies and retries.
- S9 · Martin Kleppmann and Chris Riccomini, [Designing Data-Intensive Applications, second edition, chapter 6](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch06.html) — publisher preview introducing replication and listing coverage of lag.
- S10 · PostgreSQL Global Development Group, [Log-Shipping Standby Servers](https://www.postgresql.org/docs/current/warm-standby.html) — asynchronous replication, replay and query visibility.
- S11 · Amazon Web Services, [Write sharding](https://docs.aws.amazon.com/keyspaces/latest/devguide/bp-partition-key-sharding.html) — calculated keys and the read cost of distributing writes.
- S12 · Amazon Web Services, [Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — retry multiplication, overload and randomized delays.
- S13 · Amazon Web Services, [Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — caller intent, atomic recording, retention and mismatched parameters.
- S14 · Jepsen, [Linearizability](https://jepsen.io/consistency/models/linearizable) — single-object ordering and limits during network partitions.
- S15 · Chris Richardson, [Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) — atomic publication intent, relay crashes and duplicate delivery.
- S16 · Chris Richardson, [Saga](https://microservices.io/patterns/data/saga.html) — local transactions, compensation and intermediate visibility.
- S17 · Microsoft, [Manage consistency in Azure Cosmos DB, Utilize session tokens](https://learn.microsoft.com/en-us/azure/cosmos-db/how-to-manage-consistency#utilize-session-tokens) — partition scope, automatic token tracking and transfer between application servers.
- S18 · Microsoft, [Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — isolating resource pools to contain failures.
- S19 · Chris Richardson, [Idempotent consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html) — transactional recording of processed message identifiers.
- S20 · Microsoft, [Compensating transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) — business-specific compensation, resumable progress, safe retries and manual recovery.
- S21 · PostgreSQL Global Development Group, [Data Consistency Checks at the Application Level](https://www.postgresql.org/docs/current/applevel-consistency.html) — cross-row checks and snapshots that can predate lock acquisition.
- S22 · Microsoft, [Handling concurrency conflicts in EF Core](https://learn.microsoft.com/en-us/ef/core/saving/concurrency) — conditional updates by identifier and version, conflict detection and reconciliation.
- S23 · Google, [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) — propagating deadlines and budgeting retries across requests.
- S24 · Seth Gilbert and Nancy Lynch, [Perspectives on the CAP Theorem](https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer2.pdf) — availability and correctness during network partitions.
- S25 · Maurice Herlihy and Jeannette Wing, [Linearizability](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/linearizability.pdf) — original definition in terms of invocation and response.
- S26 · Microsoft, [Consistency levels in Azure Cosmos DB](https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels#session-consistency) — read-your-writes and the minimum version a session token establishes.
