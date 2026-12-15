# How much work can the answer do without?

A file importer has to show its earliest record quickly after every write. Does it need a sorted collection?

For append-only input and one winner under a fixed order, a single candidate is enough. Compare it with each newcomer. The best of the old prefix and the new record is the best of the longer prefix. That little proof saves both a sort and an index. It fails the moment the winner can expire, someone asks for the runner-up or every tied winner must appear. For an occasional full export, keep the unsorted source too and sort when needed.

There are two quite different savings here. You can avoid **organizing** records until a reader needs them. To avoid **examining** records, you need an argument about what they could contribute. Confusing the two produces fast, plausible wrong answers.

## A cheap search can make an expensive insertion

In a packed array growing to the right, insert a record ahead of 800 others. Binary search saves comparisons. All 800 old slots still move. Count a pair once when the later arrival ranks before the earlier one. Each such pair forces one displaced slot in this representation. Eight distinct ranks arriving in order cost zero shifts. In reverse they cost `0 + 1 + … + 7 = 28`. A circular buffer that can grow at the front changes the result. A sort that recognizes a strictly descending run can reverse that entire run in linear work.

Even reversal needs a promise about ties. If equal scores must keep arrival order, reversing `3a, 3b, 2c` produces sorted scores and the wrong order for a and b. The [CPython 3.12.0 account](../discovery/sources/listsort.txt) explains the strictly decreasing condition for simple reversal.

For ordered views only at checkpoints, sort the new batch and merge it into the old prefix. A hundred additions in one gap can move the suffix once. A hundred scattered additions may require individual comparisons across it. A full export only at the end makes a single library sort a strong rival. Immediate uniqueness checks or a tight deadline for the first page can justify work on every write.

The [importer measurements](../investigations/ordering.md#does-a-predicted-crossover-survive-a-replay) found different winners on traces with equal displaced-pair counts at 16 writes per view. That reversal [failed to reproduce](../review/algorithms.md#ordering) on a fresh runtime. A stronger merge that also searched above the largest addition changed the cost again. Replay the actual overlaps, tie rules, slot representation and read deadlines. Compare peak scratch space and time to the first usable row. A fast checksum of an already built result measures neither.

## A promising branch and a certified loser

In a [Git regression case](../investigations/search.md#a-decision-with-consequences), walking back from March 2022 reached March 2021 **before** February 2022. Stopping at the first old commit would miss a recent one. Git added an option to filter by date while continuing the walk. A short history can make the complete walk cheap enough to settle the matter.

Now change the question. In a frozen graph of revisions take the two most recent distinct IDs, starting revision included, with alphabetically earlier IDs winning equal times. Here numbers are recorded times and arrows lead to parents.

```
         ↗ A90
M100
         ↘ B10 → H95
```

Visiting the most promising visible record first gives M and A. H should beat A. Sorting the selected pair again cannot put H back. Even if parent times never increase, try `M100 → B90, Z90` with `Z90 → A90`. B wins the visible tie while A should win the real one.

A one-off query can walk every reachable ID and keep only the best two actual results. With repeated queries, store an upper bound for each branch. For example, compute the best full rank among a revision and all its ancestors, parents first. B then advertises 95 while its own score stays 10. Expand B to reach H. Once M and H are in hand and the only remaining branch offers at most 90, stop.

**Why stopping works.** Every unexamined winner must still be behind some pending entry. If even the most optimistic rank behind *each* entry loses to the worst retained winner, there is nowhere for an improvement to hide. Include work held by other workers. A ceiling on time alone must be strictly older when ties could win. Inflating a bound can waste work. Understating one can hide a result. Ranking actual answers by the optimistic bound would give B credit for H.

The [bounded review](../review/algorithms.md#search) distinguishes two errors. Of 746,496 constructed ordered comparisons, emitting raw-priority removals failed 618,352. Sorting the selected IDs still failed 454,764. The enumeration deliberately links ID order and graph shape. These counts describe the model, with no estimate of real query failures.

## When the same ID deserves another visit

Allow at most three links. Arrive at X first via `T → L → P → X` and later via `T → S → X`. The latter route alone leaves room to visit X's parent W. Marking X permanently seen can lose W even if the queue runs to exhaustion.

Score X once. Expand it again when it comes with more allowance, because every shorter continuation remains available and another may have become possible. Alternatively, visit in layers of increasing distance. With unit links, the first arrival then has the most allowance. A wide layer costs memory. An **exact** length requirement defeats the argument that more remaining is always better. [Proof and counterexamples](../investigations/search.md#when-can-an-arrival-be-forgotten).

This is also why a retry with a known identity can need a [new decision about permission](commitment.md#after-the-reply-disappears). Identity can settle what to count once while leaving what may happen next unresolved. Search can prove one arrival covers another. A buyer's later withdrawal changes the allowed action.

## When local results combine

Ask each [shard](sharding.md#can-this-layout-possibly-work) for its best 20 and merge the replies. Under one total order, disjoint records and one common snapshot, any omitted item has 20 distinct predecessors on its own shard. So it cannot win globally. If instead the score is the **sum** across owners, even a local top one can mislead. Suppose A scores 6 and 0, B scores 0 and 6, and C scores 5 and 5. Neither owner sends C. Its total of 10 beats both 6s. This is an illustration of the [review's qualification](../review/placement.md#independent-recomputation).

A limit on rows returned can now be justified. It still says nothing about how many rows had to be examined, sorted or maintained locally. That decision takes us back to when the first reader needs the result.

[Knowledge base](README.md) · [Ordering](../investigations/ordering.md) · [Search](../investigations/search.md) · [Critical review of both](../review/algorithms.md)
