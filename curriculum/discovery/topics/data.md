# Data Systems

**15% of editorial effort.**

**Entry from Concurrency and Execution.** Follow two requests that both see the last place free. Now let a second service process and an import job write to the same database. A lock inside one process leaves the other writers free to act. What must the store enforce before anyone gets a confirmation?

## Topic progression

### Storage models, keys and constraints

Decide what gets its own record. A reservation ID distinguishes bookings. A room key and a time interval identify competing claims. Two distinct starts can still overlap. Separate requests awaiting review from allocations that consume capacity.

**Partial.** [Room exclusion](../../../research/investigations/conflicts.md#firm-reservations-at-one-authoritative-database) gives a precise rule. At [Stripe](../../../research/investigations/migration.md#stripe-moving-active-subscriptions-out-of-customer-records), changing one embedded subscription rewrote the customer record. Compare an embedded schedule with individually keyed reservations under the same edits, cancellations and lookups.

### Transactions, ACID and isolation

Once rooms share staff, two legal room bookings can exceed the staffing limit. Committing each booking in full still allows both writers to count the same last place. Keep room exclusion in place. Choose between locking the staffing pool before a fresh read and using serializable transactions that may require repeating the whole decision.

**Supported** for [choosing how to protect the shared limit](../../../research/review/effects.md#conflicting-claims). The [competing transactions](../../../research/investigations/conflicts.md#when-two-different-rooms-must-compete) establish possible outcomes. To extend the promise to durability, specify the failure and check which acknowledged confirmations survive restart.

### Joins and result cardinality

The committed schedule now feeds an occupancy report. Joining each reservation to its guests can turn one booking into several rows. Decide what to count, where to aggregate and whether empty rooms must appear before comparing faster queries.

**Gap.** [Result checks](../../../research/knowledge/evidence.md#what-a-passing-comparison-missed) expose missing and duplicate rows. We need matched join and aggregation queries with independently verified totals for empty rooms and bookings with multiple guests.

### Indexes and query plans

Keep the answer fixed. Compare scanning the schedule, rewriting the query and maintaining a room-and-time index. A narrow lookup and a whole-season report may justify different plans.

**Gap · highest priority.** [Buttondown changed several things](../../../research/investigations/placement.md#hold-the-promise-fixed). Isolate each change on one database. Compare estimated and actual rows, pages read, index space and booking write costs as the share of rows selected changes. This gives scaling proposals a credible single-writer alternative.

### Snapshots, caching and invalidation

Before reusing an expensive answer, decide which readers can tolerate an older view. A report may need one consistent snapshot. A customer returning after confirmation must see that change or a later revision.

**Supported.** [Three stale reads](../../../research/review/placement.md#read-consistency--three-histories-and-a-failed-remedy) separate an old snapshot, delayed cache fill and replica lag. To diagnose a real case, capture the serving path, snapshot and fill order at the failed read.

### Partition keys, skew and sharding

**Start here for “Should we shard?”** Distinguish adding a read copy, partitioning one table locally and dividing write ownership. A room key keeps conflicts together within a room but can split the staffing decision. A pool key keeps it local but may concentrate demand.

**Supported** for [rejecting a key](../../../research/knowledge/sharding.md#can-this-layout-possibly-work). Compare work per key over the same peak interval with safe capacity per writer. One indivisible hot key can rule out a layout. Even if each key fits, [several may overload one writer](../../../research/review/placement.md#independent-recomputation).

## Exit to Performance and Scalability

Defend a single-database design, name which reads can move and identify what a proposed key would separate. Defer storage engine internals and database-specific tuning until the workload exposes a choice that depends on them. Take the competing report and booking traffic into **Performance and Scalability** to measure what still limits timely confirmations. Revisit a physical split in **Distributed Systems** once the cost of preserving a shared decision across writers is clear. Leave cutover and recovery to **Reliability and Production Engineering**.

[← Concurrency and Execution](concurrency.md) · [All six disciplines](README.md) · [Performance and Scalability →](performance.md)
