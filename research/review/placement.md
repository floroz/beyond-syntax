# Which change requires another writer?

Lead review of [placement](../investigations/placement.md), [operations, Placement](../investigations/comparison/operations.md#placement) and [the replica comparison](../investigations/comparison/replica.md) · 15 December 2026

## Sharding · Preserve the decision, narrow two claims

**What changed at Figma.** Liang gives two reasons that 65% fails as a trigger. The team still saw headroom and had a larger instance available. Even after that upgrade, moving eligible reads, pooling and redirecting new uses, whole table groups offered another step. Steele's decisive change was the forecast for an individual table and observed maintenance trouble. The projected I/O ceiling differs from the earlier CPU concern. Their logical rehearsal still shared a physical server. They copied the entire dataset to destinations before limiting access. Sizing transient storage by final ownership alone can kill an otherwise plausible move. The ten-second result concerned primaries on the first physical horizontal move. It cannot certify the illustrative interrupted move, recovery or a second split. [F1–F2 below]

**Correction.** Liang identifies the aim of an extra year and reports progress without a measured extension. His statement about pooling concerns connections. Attributing a measured year to the package or assuming zero effect on per-write cost goes beyond it. The [opening reconstruction](../investigations/placement.md#what-changed-at-figma) now keeps those inferences out. Steele's later shorthand about a largest instance in 2020 is compatible with a within-year upgrade, but neither post gives a precise upgrade date.

**Decision test.** Retest the cheapest *combination* of query reduction, larger protected storage, offloading eligible reads and moving whole groups with the same accepted work, failure and freshness promises. Time to a safe restore can run out first. If the combination passes through review and another attempt, the forecast alone cannot force an immediate split. A hard requirement to survive a neighbor's datastore failure can force separation earlier. Stall one database and verify the unaffected path including admission to shared workers. Shopify confirms sharing, not the constructed saturation rates. A proposed move fails if the one indivisible hot key exceeds the protected capacity, if common commits can fracture, or if the next rebalance cannot finish before growth catches the new map. A datastore that coordinates across owners remains a rival when co-location fails. The application cannot inherit atomicity from a successful happy-path rehearsal.

### Independent recomputation

I reran the following with local Python 3. Times in months assume smooth growth and constant demand per operation. The layout search enumerates owner assignments, minimizing the largest additive load. No deployment data went into either calculation.

```python
from itertools import product
from math import log, log1p
for d, g in [(6000, .04), (6000, .08), (6000, .12), (5000, .12)]:
    print(log(10000/d) / log1p(g))
for scale in (1/.7, 1.3):
    print(12 * log(scale) / log(3))
print((1 - 3**(-1/12)) / .30)
for costs, k in [([60]*3, 2), ([60]*3, 3), ([75,35,45,25], 2), ([75,35,45,25], 3)]:
    print(min(max(sum(d for d,t in zip(costs,p) if t == j) for j in range(k))
              for p in product(range(k), repeat=len(costs))))
```

- Crossings were 13.024, 6.637, 4.507 and 6.116. Deducting 5.5 months leaves 1.137 months at 8% or a 0.993-month deficit at 12% for the original residual. If a separate restore limit arrives in month four, even the 8% case is late. Interruption still has to fit independently. At 12 + 15 seconds only three seconds remain for uncounted waiting under the example contract.
- Gains were 3.896 months for a uniform demand cut or 2.866 for added capacity. One month is *possible* if the 30% saving applies to only 0.2916 of total CPU demand, since the total multiplier would be `1 − .30 × .2916 ≈ 3^(−1/12)`. This resolves no historical ambiguity. The two months of development matter only to the extent they delay other work or arrive too late. [F3]
- Optimum loads were 120, 60, 100 and 75. At capacity 100 the last two results distinguish *barely fits* from *room to grow*. Even the latter leaves a key of 75 whose growth cannot be repaired by moving it whole. No proof covers changed routing costs or a second resource.
- The operations comparison's local top 20 claim survives for disjoint records in a common total order on one snapshot. An omitted item already has 20 distinct predecessors on its owner. If replicas are counted as distinct predecessors before deduplication, or scores are aggregated across owners after truncation, that proof may lose its premise. It says nothing about work per owner.

## Read consistency · Three histories and a failed remedy

The same response, 7 after an acknowledged 8, admits all three executions on one retained history. These are deductions from the passages below. No incident logs or live PostgreSQL installation were used.

| Explanation | Counterfactual control | What defeats the proposed fix |
|---|---|---|
| A standby has flushed the commit but has yet to replay it. | On that same history compare the commit position with receive, flush and replay at snapshot acquisition. Open a new snapshot after replay with caches bypassed. | Waiting for disk alone, or for replay on a different standby, permits this result. A query after the fact cannot identify the earlier path. |
| A fill holding 7 arrives after invalidation for 8. | Gate the reply and evict any ordinary entry before releasing it. Compare the hit with a fresh direct read. | Even a successful second check of 7 can be followed by commit 8, invalidation 8, then insertion 7. A separate preflight check leaves the race open. |
| A live repeatable-read transaction took a snapshot at 7. Another transaction saved 8. | Issue the ordinary query in that old transaction, then start a fresh transaction on the same primary. | Moving to the primary or synchronizing all standbys cannot renew an existing snapshot. A bare transaction start before the save is insufficient. |

**Correction to the cache row.** To prevent resurrection *after a processed invalidation*, order the fill's comparison and publication together against that invalidation, preserving a high-water mark or equivalent evidence beyond ordinary eviction for the lifetime of possible old fills. This deliberately leaves an interval before delivery of the invalidation. An editor's minimum on every answer can protect that editor through the interval. It cannot detect someone else's later withdrawal. An old document token can likewise predate it [Z]. Nor can revision 9 on a different branch prove inclusion of 8. Stronger promises require current authority or reconciled history. Waiting for all reads to become current would impose unnecessary delay on tolerated stale counts.

## Primary passages reopened

Selected passages accessed 15 December 2026. These are original notes. Historical operator reports supply neither independent timings nor matched baselines.

- **F1** Tim Liang, Figma, [The growing pains of database architecture](https://www.figma.com/blog/how-figma-scaled-to-multiple-databases/), 4 April 2023. Opening numbered list and limitations, Exploring our options, production results immediately before Planning for our horizontal future. The list specifies the two instance sizes and the extra-year objective. Write load and sensitive reads remained. The account reports about 30 seconds of partial impact and 2% drops per operation. The later CPU number lacks a matched peak.
- **F2** Sammy Steele, Figma, [How Figma’s databases team lived to tell the scale](https://www.figma.com/blog/how-figmas-databases-team-lived-to-tell-the-scale/), 14 March 2024. Opening through Scaffolding, Exploring our options, end of Path to horizontal sharding, Our unique approach, shadow planning and views paragraphs, physical operation and closing roadmap. The author connects forecast, vacuum impact, migration risk and narrower SQL support. Nine months to a first table, full replication, ten seconds of partial availability on primaries and remaining atomicity work concern different parts of that argument.
- **F3** Samantha Steele with Simon Elisha, AWS, [Official AWS Podcast 669, Figma V01](https://d1.awsstatic.com/official-aws-podcast/the-official-aws-podcast/2023-transcripts/669%20Figma.pdf), transcript p. 3, 06:33–07:18. The speaker explicitly treats a month as the gross benefit against two months' work. The affected fraction and counterfactual schedule are absent. Audio and publication date unverified.
- **I** Xavier Denis, Shopify, [A Pods Architecture To Allow Shopify To Scale](https://shopify.engineering/a-pods-architecture-to-allow-shopify-to-scale), 2 March 2018, paragraph on shared resources and Request Lifecycle. Routing restricts each action to one pod while application and job resources remain common. The scope of failure therefore depends on behavior outside the database too.
- **B13** Martin Kleppmann and Chris Riccomini, *Designing Data-Intensive Applications*, 2nd edition, 2026, O'Reilly openings of [chapter 6](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch06.html) and [chapter 7](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch07.html) through the reference to Fig. 7-1. Copying an entire dataset can aid read throughput. Normally each record has one shard, which can have several copies, and nodes can hold several shards. Those distinctions support the alternatives. Neither preview supplies the specific stale-read protocols. The replica supplement's mechanism rests on the primary passages below.
- **P** PostgreSQL Global Development Group, PostgreSQL 18, [Log-Shipping Standby Servers](https://www.postgresql.org/docs/18/warm-standby.html), §§26.2.5.2, 26.2.7–8, and [Transaction Isolation](https://www.postgresql.org/docs/18/transaction-iso.html), §§13.2.1–2. The monitoring section contrasts flushed and replayed positions. Remote application waits for replay on current synchronous standbys. Cascades can remain asynchronous. The ordinary repeatable-read query retains its first statement view across another transaction's later commit, while read committed refreshes between commands. This is version-specific behavior.
- **M** Meta Engineering, [Cache made consistent](https://engineering.fb.com/2022/06/08/core-infra/cache-made-consistent/), 8 June 2022, opening 42/43 example, next eviction paragraph and discussion of dynamic caches. A newer value installed by invalidation can be overwritten by an older reply. Eviction can remove conflict evidence. The extra recheck schedule above is my adaptation.
- **Z** Ruoming Pang and colleagues, [Zanzibar](https://www.usenix.org/system/files/atc19-pang.pdf), USENIX ATC 2019, PDF pp. 4–5, two-step content protocol and paragraph on timestamp choice. Storing a token with content constrains later evaluation to that timestamp or fresher. A later policy change need not be included merely by that constraint. No product incident inferred.
