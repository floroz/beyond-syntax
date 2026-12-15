# 02 · Computational thinking

Start with what a correct answer must preserve. Model the work for a specific workload and ask what would change the choice.

Cases, quantities, calculations and checks are original teaching examples. [Research notes and verification](../../research/sources/02/README.md) distinguish source findings from our deductions.

## 02.01 · Problem specification

**Can workers discard revisions before merging their results?**

**Decision.** An import needs one row per account, sorted by account ID. The latest timestamp wins. Ties go to the last row in the file. Workers finish chunks in any order. Can they send just local winners?

**Reasoning.** One account lists Ana at 10:00, Bo at 10:00 and Cy at 09:00 on the same day. Keeping the first gives Ana. Keeping the last gives Cy. We need Bo.

Number rows before splitting. Compare timestamps, breaking ties by larger original row number. A row beaten inside its chunk cannot win globally. Compare local winners by the same rule, then sort the survivors by account ID. Even if Ana’s chunk finishes last, Bo wins.

**Check.** An audit needs every row tied for latest. What must workers send? All rows tied for latest per account in each chunk. For each account, combine ties at the greatest timestamp across chunks. Discard earlier candidates.

**Evidence.** [S1] output predicates, [S3] counterexamples, [S9] row precedence and [S10] partial aggregation. · [Notes](../../research/sources/02/README.md#0201--which-information-may-disappear)

## 02.02 · Asymptotic growth

**Will doubling the import break a fifteen-minute deadline?**

**Decision.** A duplicate check takes six minutes for 10,000 distinct, fixed-width IDs. It compares each ID with every earlier one. Should we replace it before accepting 20,000 distinct IDs?

**Reasoning.** The comparison counts run from zero to n − 1. Their sum, n(n − 1)/2, grows from 49,995,000 to 199,990,000. At steady cost per comparison, that’s about 24 minutes if comparisons dominate.

Merge-sort the IDs. Equal keys become neighbors, so one scan finds duplicates. Halving gives about log₂ n levels, each merging at most n items. O(n log n) bounds how the work grows. It cannot predict seconds spent allocating and copying. Time the entire alternative on a representative batch.

**Check.** Profiling attributes five of the six minutes to fixed startup and one to comparisons. Still replace it for this deadline? Five plus roughly four gives nine minutes. Verify at full size before rewriting.

**Evidence.** [S1] operation counts, [S6] theorem 11.1, [S4] merge copies and [S11] measured sorting trade-offs. · [Notes](../../research/sources/02/README.md#0202--does-a-scaling-law-settle-a-deadline)

## 02.03 · Data representation

**Does an ordered range query always need a sorted index?**

**Decision.** Each morning a service loads a million unique integer codes. Each day 10,000 queries each span 100,000 possible integers. Most return a handful in ascending order. Keep a hash map or sort an array once?

**Reasoning.** A well-distributed hash map with controlled load offers expected constant time per key. Probing in order still takes a billion lookups a day. Scanning the whole map costs even more visits.

Sort once. For 4 through 8 in [2, 5, 8, 12], binary search halves the candidates until it finds the first code at least 4 or reaches the end. Emit 5 and 8, stopping at 12. That costs O(log n + k) for k matches among n entries, about 20 search comparisons at a million entries plus output.

**Check.** The map already serves exact lookups. Every interval now spans at most five consecutive integers. Build the array? Probe each possible key in order. Five lookups suffice even when none match.

**Evidence.** [S6] theorem 5.1, [S7] bisection and [S12] map iteration. · [Notes](../../research/sources/02/README.md#0203--count-the-key-domain-as-well-as-the-results)

## 02.04 · Loop invariants

**Can a heap stay valid while losing a slow request?**

**Decision.** Keep the 100 slowest requests in one pass, storing only those records besides the current input. Ties are arbitrary. Once full, should we always replace the minimum?

**Reasoning.** Shrink the limit to two. With 80 and 90 ms retained, replacing 80 with 70 leaves a valid min-heap. It also loses a slower request.

Keep everything until full. From then on keep exactly two, each at least as slow as every reject. This invariant starts true because nothing has been discarded. The min-heap’s root gives the cutoff, 80. Rejecting 70 or a tie preserves the rule. For 95, evict 80 and restore heap order. Replacing the minimum with a larger value can never lower the cutoff, so all earlier rejects stay below or tied. This works for 100 too.

**Check.** Keep the five cheapest bids instead. Which end should the heap expose? The most expensive survivor. Replace it only with a cheaper bid.

**Evidence.** [S1] induction, [S7] unconditional replacement and [S11] the guard in `nlargest`. · [Notes](../../research/sources/02/README.md#0204--what-exactly-does-the-heap-guarantee)

## 02.05 · Topological ordering

**Can a build start while part of its plan is blocked?**

**Decision.** A runner must validate the entire plan before execution. Can it sort by initial prerequisite counts and start immediately?

**Reasoning.** Draw arrows from prerequisites to dependents. In A → B → C, B and C each start with one prerequisite. A tie could put C before B. Instead, list each task’s dependents. Queue tasks with zero remaining prerequisites. Append each dequeued task to the plan, decrement its dependents’ counts and queue any reaching zero. Each arrow needs at most one update.

If the queue empties early, every remaining task has a remaining prerequisite. Follow those links backward and a task must repeat. Reject the plan before execution.

**Check.** Independent work is now allowed. X and Y require each other, R needs X, and D stands alone. What can run? D. Only X and Y form the cycle. R is blocked downstream.

**Evidence.** [S4] assumes acyclic input, [S8] rejects incomplete orders, [S7] permits partial progress. · [Notes](../../research/sources/02/README.md#0205--producing-an-order-and-validating-a-plan)

## 02.06 · Weighted shortest paths

**When can a converter stop searching for a faster route?**

**Decision.** Direct conversion takes nine seconds. Three steps through two intermediate formats take two seconds each. All routes preserve the required information. Only the current format determines the next options. Times are fixed, additive and nonnegative.

**Reasoning.** Breadth-first search minimizes steps, so it picks the direct route. The first known time to the destination is nine seconds.

Dijkstra’s algorithm repeatedly finalizes the smallest pending total and updates routes through that format. Finalizing the intermediates at two and four lowers the destination to six. Stop when the destination itself comes out cheapest. Suppose a faster route existed. Its first unfinished format would already have a cheaper pending total. We examined that step when we finalized its predecessor, and the remaining steps cannot subtract time.

**Check.** Minimize approvals, one per step. Breadth-first search works. What if the direct step needs one approval and all three indirect steps are automatic? Weight each step by approvals. The longer route costs zero.

**Evidence.** [S3] competing objectives, [S1] proof, [S13] stopping rule and [S14] queue implementation. · [Notes](../../research/sources/02/README.md#0206--discovery-is-too-early)

## 02.07 · Dynamic programming

**Can a cleanup job always take the largest available batch?**

**Decision.** An API accepts exactly 1, 3 or 4 records per call. Clear six records in the fewest calls, without padding. Taking four leaves two single calls. Two threes do better.

**Reasoning.** Let F(r) be the fewest calls for r remaining records. Set F(0) = 0. For each batch b that fits, try 1 + F(r − b) and take the minimum. Every solution starts with some b. Improving its remainder would improve the whole plan.

Fill the table in increasing order. For zero through six records the answers are 0, 1, 2, 1, 1, 2, 2. F(4) and F(6) reuse F(3). Each entry takes at most three trials.

**Check.** Only one batch of three is allowed. Can we reuse F(3)? It takes one call if that batch remains and three otherwise. Mark the batch unavailable as soon as it is used. Six now needs three calls, for example 4 + 1 + 1.

**Evidence.** [S1] dependency order, [S2] repeated work and [S4] cached optimization. · [Notes](../../research/sources/02/README.md#0207--which-partial-answers-are-interchangeable)

## Sources

- S1 · Erik Demaine, Jason Ku and Justin Solomon, MIT 6.006, Spring 2020. [Introduction](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/477c78e0af2df61fa205bcc6cb613ceb_MIT6_006S20_lec1.pdf), pp. 1–3. [Breadth-first search](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/196a95604877d326c6586e60477b59d4_MIT6_006S20_lec9.pdf), pp. 3–4. [Dijkstra](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/d819e7f4568aced8d5b59e03db6c7b67_MIT6_006S20_lec13.pdf), pp. 1–3. [Dynamic programming](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/9eb3e9a51a7b5b60b0f67c2277f8b0ee_MIT6_006S20_lec15.pdf), pp. 1–4.
- S2 · Harold Abelson and Gerald Jay Sussman with Julie Sussman, *Structure and Interpretation of Computer Programs*, [§1.2.2, Tree Recursion](https://sicp.sourceacademy.org/chapters/1.2.2.html), Fibonacci and counting change.
- S3 · Steven Skiena, *The Algorithm Design Manual*, 3rd ed., [chapter 1](https://www.algorist.com/algowiki/Chapter_1.html), exercises 1.3–1.5.
- S4 · Linda Xiao and Thomas H. Cormen, [Python code for *Introduction to Algorithms*, 4th ed.](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/), Resources, chapters 2, 14, 20 and 22.
- S6 · Pat Morin, *Open Data Structures*, [Hash Tables](https://opendatastructures.org/newhtml/ods/latex2/hashing.html), theorem 5.1, and [Sorting Algorithms](https://opendatastructures.org/newhtml/ods/latex2/sorting.html), theorem 11.1.
- S7 · Python Software Foundation, [bisect](https://docs.python.org/3/library/bisect.html#bisect.bisect_left), `bisect_left` and Performance Notes, [heapq](https://docs.python.org/3/library/heapq.html#heapq.heapreplace), `heapreplace`, and [graphlib](https://docs.python.org/3/library/graphlib.html#graphlib.TopologicalSorter.prepare), `TopologicalSorter.prepare`.
- S8 · Robert Sedgewick and Kevin Wayne, *Algorithms*, 4th ed., [TopologicalX](https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/TopologicalX.java#L45-L77), first constructor.
- S9 · PostgreSQL Global Development Group, [SELECT](https://www.postgresql.org/docs/18/sql-select.html#SQL-DISTINCT), version 18, DISTINCT clause.
- S10 · Jeffrey Dean and Sanjay Ghemawat, [MapReduce](https://www.usenix.org/legacy/events/osdi04/tech/full_papers/dean/dean.pdf), OSDI 2004, §§4.2–4.3.
- S11 · CPython contributors, v3.13.0, [list sort design notes](https://github.com/python/cpython/blob/v3.13.0/Objects/listsort.txt#L26-L39), comparison costs, and [heap selection](https://github.com/python/cpython/blob/v3.13.0/Lib/heapq.py#L509-L539), `nlargest`.
- S12 · Oracle, Java SE 21, [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html), class description on iteration and capacity.
- S13 · Edsger W. Dijkstra, [A Note on Two Problems in Connexion with Graphs](https://www.cs.cornell.edu/courses/JavaAndDS/shortestPath/1959dijkstra.pdf), 1959, problem 2, p. 270.
- S14 · NetworkX developers, [Weighted shortest paths](https://networkx.org/documentation/stable/_modules/networkx/algorithms/shortest_paths/weighted.html), version 3.7, `_dijkstra_multisource`, priority queue loop.
