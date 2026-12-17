# When does a database need another writer?

A busy database serves document edits, a permission check before every download and a report that can trail by a minute. Which would you move first?

There isn't enough information yet. In this example, moving the report could remove most of the pressure. It could also leave the limiting resource untouched. Moving the permission check could make the biggest dent in traffic and let a former collaborator download the document. Start with the work a change can **safely remove from the resource that runs out first**.

A replica is another copy. Sharding divides ownership of rows so different writers can accept changes independently. A shard can itself have replicas. Moving whole tables to another writer is a third option. Each changes a different part of the argument.

## Find the limit that survives the cheaper changes

Use a busy interval that includes the difficult mix of customers, background jobs and retries. Record demand on each resource per operation, including the cost of keeping a recoverable copy. Separate time working from [time holding a place while waiting](capacity.md). Replay enough original demand to see refused and late work too.

- If the report dominates storage reads, try removing redundant work and routing eligible reads elsewhere. Check [which copy can answer](freshness.md) and what happens to the primary when that copy falls behind. Test the changes together. Improving a query and offloading it can both claim the same saving.
- If the writer still runs out of storage throughput, test a larger protected host. If document edits and reports use separable tables, trace joins, transactions, maintenance and restore dependencies in running code. A busy but independent table group can move whole. Once the limiting table is alone, moving its neighbors again buys it nothing.
- If every edit appends an audit record in the same commit, map them together. A scheme that completes the edit and retries the audit later permits a visible edit without its record. Price coordination across writers when the transaction really must span them. A cheaper design that relaxes the promise needs someone empowered to make that decision.

[Figma's accounts](../investigations/placement.md#what-changed-at-figma) are useful precisely because the reason changed. With peak CPU above roughly 65%, the team still had room to grow the host, pool connections, move some reads and direct new uses elsewhere. An extra year was the aim. They subsequently moved whole groups. Maintenance trouble on large tables and a projected I/O ceiling for individual writers made row placement urgent. The team tried routing against real query shapes, then used views on one host before moving traffic to independent databases. A logical rehearsal can catch a changed result. It cannot demonstrate independent capacity or failure containment.

The first horizontal move took roughly nine months end to end. That figure came afterward. The [audit](../review/placement.md#sharding--preserve-the-decision-narrow-two-claims) found no matched before-and-after baseline or demonstrated repeat split. [Buttondown](../investigations/placement.md#hold-the-promise-fixed) reports improving a path on a roughly 2 TB database after moving hosts and tuning queries. Neither size nor a CPU percentage decides this.

## Can this layout possibly work?

Suppose each writer safely carries 100 units of the limiting resource. Count work in the **same peak interval**. If each key has one owner and its costs add unchanged, the busiest of `k` equal writers must carry at least

```
max(demand of the heaviest key, total demand / k)
```

Someone gets the heaviest key. If every writer got less than the mean, some work would be missing. Two small [constructed counterexamples](../investigations/placement.md#can-the-proposed-owners-carry-it) show why this is a rejection test.

* One tenant needs 115 out of 240. Four writers average 60. Hashing by tenant still overloads one writer. Splitting by document helps only if demand actually divides. One contested balance shared by all those documents can leave the limit intact.
* Three keys need 60 each. With two writers the bound is 90, yet two keys have to share. The best layout needs 120. Three writers can take one each.

Now price what placement changed. A request to every owner can add a fixed cost on **each**, and the slowest required answer limits completion. Conversely, if only the best 20 distinct documents matter, each owner can send just its best 20 under a common total order on disjoint records at one snapshot. An omitted document already has 20 distinct predecessors. This [search argument](discarding.md#when-local-results-combine) breaks if local scores have to be combined to compute a global score. Even where it works it bounds replies, leaving local scans open.

Test the actual map again after growth. Where can the largest key go next? Include copy space, replay under load, route changes, a failed move, restore of the routing information with the data and the next rebalance. Figma copied the full data to destinations before narrowing ownership. Final row counts would have understated temporary space.

## A spare fleet can still need isolation

Suppose a slow shop attracts eight requests a second and each occupies a worker for ten seconds. Healthy shops need 40 of 100 workers. The other 60 can be gone in about 7.5 seconds, before the first timeout. A separate database for the slow shop leaves this failure intact. Try protecting worker slots and connection pools. If healthy shops must survive loss of the very store they share, separate stores may also be necessary.

This is a [constructed failure informed by Shopify](../investigations/placement.md#isolation-can-justify-a-split-on-an-idle-fleet). Stall a store and follow both a healthy request and a background job through routing, queues and provisioning. Verify the survivor can carry displaced work and has authority to accept it. Separation buys only the independence that survives those tests.

## When to prepare and when to move

In a [worked forecast](../investigations/placement.md#how-much-time-can-be-spent-deciding), residual peak demand is 6,000 operations per second against 10,000 safe. At steady 8% monthly growth, solving `6,000 × 1.08^t = 10,000` gives 6.6 months. If preparation, rehearsal, a failed attempt and retry need 5.5 months, only 1.1 remain to decide when to start. At 12% the crossing is in 4.5 months. A restore deadline failing in month four brings both dates forward. Seek interim relief now if either adverse case is credible. Actual launches can jump over a smooth forecast.

**Preparation buys information.** Instrument keys and rehearse while deferral is still safe. Defer the physical split if combined remedies meet isolation needs and cover the time to the next review plus all remaining preparation, rehearsal, a failed move and a retry. Check cumulative interruption separately. A year of headroom cannot make 20 seconds to abort and 15 to retry fit a 30-second allowance. Commit to a map when the cheaper options fail, its peak and failure behavior hold up, and [both exits from the move](return.md#the-clock-runs-on-the-way-back-too) fit. Otherwise challenge the key, capacity or obligation before betting the service on the move.

[Knowledge base](README.md) · [Placement investigation](../investigations/placement.md) · [Calculations and objections](../review/placement.md)
