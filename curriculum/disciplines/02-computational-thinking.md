# 02 · Computational thinking

Choose an algorithm by stating what the answer must preserve, finding a case that breaks a tempting shortcut and counting the work a correct method does.

## 02.01 · Problem specification

**Can we remove duplicates before sorting an import?**

**Decision.** A nightly import needs one row per account, sorted by account ID. The latest timestamp wins. For equal timestamps, keep the last row in the original file. A teammate proposes keeping the first row seen for each account.

**Reasoning.** Try three revisions of one account in file order. Ana and Bo both have a timestamp of 10:00, followed by Cy at 09:00 on the same day. Keeping the first gives Ana. Keeping the last gives Cy. The required answer is Bo. Number rows before reordering. For each account, keep the row with the later timestamp, breaking ties by larger row number. The first row for an account wins by default. Each later row need only beat the current winner, who already beat every earlier rival. Sort just the winners by account ID.

**Check.** Two sensors report the same value. Can you discard one reading before computing the maximum? Yes, if only the maximum value matters. To count the sensors reporting that maximum, preserve their identities.

**Evidence.** [S1] lecture 1, pp. 1–2, on specifying acceptable outputs and proving correctness. [S3] chapter 1 on counterexamples.

## 02.02 · Asymptotic growth

**Will doubling the import size double the runtime?**

**Decision.** A validator compares each fixed-width identifier with every earlier one to detect duplicates. It takes six minutes for 10,000 distinct records. Can 20,000 distinct records fit a fifteen-minute window?

**Reasoning.** For n records, the comparison counts run from zero to n − 1. Their sum is n(n − 1)/2. Work rises from 49,995,000 to 199,990,000 comparisons. If comparisons dominate and their cost stays steady, expect about 24 minutes. Instead, merge-sort the identifiers, then scan neighboring pairs. Equal keys now sit together. Splitting into halves gives about log₂ n levels, each doing at most a constant times n work. The resulting O(n log n) describes an upper bound on growth. Time the entire replacement on a representative batch before promising fifteen minutes.

**Check.** Each order triggers twelve fixed rules. What happens when orders double? Evaluations double because the inner count stays at twelve. Two nested loops can still do linear work.

**Evidence.** [S1] lecture 1, p. 2, on counting operations. [S6] theorem 11.1 on merge sort.

## 02.03 · Data representation

**Should a lookup table be a hash map or a sorted array?**

**Decision.** A process loads a million unique integer codes once each morning. It handles occasional exact lookups and thousands of requests for all codes in an inclusive interval, in ascending order.

**Reasoning.** A hash map can find one key in expected constant time when the hash function spreads keys evenly across enough buckets. Its buckets give no numeric order. A wide interval with few matches could require scanning the whole map. Sort an array once. For codes 2, 5, 8, 12 and a request from 4 through 8, binary search halves the search area until it finds the first code at least 4. Return 5 and 8, then stop at 12. Among n codes, finding the start and reporting k matches costs O(log n + k). Even a perfect index must emit all k results.

**Check.** A worker only tests membership and adds codes throughout the day. Which structure would you choose? Favor hashing. Inserting a new smallest code into a packed sorted array shifts every existing entry.

**Evidence.** [S6] theorem 5.1 on expected hash-table costs. [S7] on binary search and insertion. [S5] on ordered search and hashing.

## 02.04 · Loop invariants

**How can we keep the 100 slowest requests in one pass?**

**Decision.** Millions of request durations arrive in a stream that cannot be replayed. You can retain 100 records besides the current input. Any selection among tied durations is acceptable.

**Reasoning.** A loop invariant is a claim that holds after every step. Keep everything until full. From then on, every retained duration must be at least as large as every discarded one. Use a min-heap, which keeps the shortest retained request at the top. If that cutoff is 80 ms, discard a new 70 ms request. A tie can also be discarded. For 95 ms, replace the 80 ms record and restore heap order. All previous rejects were at most 80 ms, and every survivor is at least 80 ms. The claim still holds, so it proves the final selection. The heap itself needn’t be fully sorted.

**Check.** Keep the five cheapest bids instead. Which bid should be easiest to remove? Use a max-heap to expose the most expensive retained bid and replace it only with a cheaper one.

**Evidence.** [S1] lecture 1 on induction. [S7] on heap order and fixed-size replacement.

## 02.05 · Topological ordering

**Can a build start if two tasks depend on each other?**

**Decision.** A runner must validate the entire build plan before executing anything. Each task lists its prerequisites. A teammate suggests sorting tasks by their initial prerequisite counts.

**Reasoning.** Draw arrows from prerequisites to dependents. In A → B → C, B and C both start with one prerequisite. A fixed tie order could put C before B. Queue every task with zero remaining prerequisites. Append one queued task to the plan, subtract one from each dependent’s count and queue any that reach zero. Each task enters at most once and each arrow needs at most one update. If the queue empties early, every remaining task has a remaining prerequisite. Follow those prerequisites backward. In a finite set a task must repeat, exposing a cycle. Reject the entire plan.

**Check.** Imports X and Y require each other. Report R needs X and has no dependents. Which tasks form the cycle? X and Y. R is blocked, but no arrow leads from R back into the cycle.

**Evidence.** [S8] on the queue algorithm, updates to prerequisite counts and rejection of incomplete orders.

## 02.06 · Weighted shortest paths

**Does the fewest-step conversion finish fastest?**

**Decision.** A direct file conversion takes nine seconds. A route through two intermediate formats takes two seconds per step. All routes preserve the required information. Times are fixed, additive and nonnegative.

**Reasoning.** Draw a point for each format and an arrow for each conversion. Breadth-first search explores by number of arrows, so it selects the direct route. Dijkstra’s algorithm instead tracks the best total time found for each format. Repeatedly finalize the smallest pending total and update routes through that format. The destination first appears at nine seconds. Finalizing the intermediates at two and four lowers its total to six. Stop when the destination itself is finalized. With nonnegative costs, extending any remaining route cannot undercut that time.

**Check.** A migration needs exactly one manual approval per transition. Which search minimizes approvals? Breadth-first search. If some transitions require no approval, the number of arrows no longer measures the objective.

**Evidence.** [S1] lecture 9, pp. 3–4, and lecture 13, pp. 1–3, on distance and finalization. [S3] exercises 1.3–1.4 on competing route objectives.

## 02.07 · Dynamic programming

**Can a cleanup job always take the largest available batch?**

**Decision.** An API accepts batches of exactly 1, 3 or 4 records. Every call costs the same. Clear six records in the fewest calls without padding.

**Reasoning.** Taking four leaves two single calls. Two batches of three do better. Let F(r) be the fewest calls for r remaining records. Set F(0) = 0. For every allowed batch b that fits, try 1 + F(r − b) and take the minimum. Every solution starts with one of those choices. If its remaining calls could be improved, the whole solution could too. For zero through six records the answers are 0, 1, 2, 1, 1, 2, 2. Store each answer once, in increasing order. Both F(4) and F(6) can reuse F(3). With three batch sizes, each new answer takes at most three trials.

**Check.** What if only one batch of three is allowed? With three records left, the answer is one call if that batch remains available and three otherwise. Track availability alongside the count. Six now needs three calls, for example 4 + 1 + 1.

**Evidence.** [S1] lecture 15, pp. 3–4, on defining and ordering subproblems. [S2] §1.2.2 illustrates repeated work and counts ways to make change. Here the objective is to minimize calls.

## Sources

The scenarios, calculations and checks are original teaching examples. For a ten-minute session, spend two minutes stating the decision, five tracing the example and three solving the check before reading its answer.

- S1 · Erik Demaine, Jason Ku and Justin Solomon, MIT 6.006, Spring 2020. [Lecture 1](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/477c78e0af2df61fa205bcc6cb613ceb_MIT6_006S20_lec1.pdf), [lecture 9](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/196a95604877d326c6586e60477b59d4_MIT6_006S20_lec9.pdf), [lecture 13](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/d819e7f4568aced8d5b59e03db6c7b67_MIT6_006S20_lec13.pdf) and [lecture 15](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/9eb3e9a51a7b5b60b0f67c2277f8b0ee_MIT6_006S20_lec15.pdf).
- S2 · Harold Abelson and Gerald Jay Sussman with Julie Sussman, *Structure and Interpretation of Computer Programs*, [comparison edition §1.2.2](https://sicp.sourceacademy.org/chapters/1.2.2.html).
- S3 · Steven Skiena, *The Algorithm Design Manual*, third edition, [chapter 1 exercise statements](https://www.algorist.com/algowiki/Chapter_1.html). See exercises 1.3–1.5 on competing objectives and counterexamples.
- S5 · Donald E. Knuth, *The Art of Computer Programming*, volume 3, second edition, [preface and chapter 6 contents](https://www.informit.com/store/art-of-computer-programming-volume-3-sorting-and-searching-9780201896855). These establish the search methods covered. The cost bounds come from S6 and S7.
- S6 · Pat Morin, *Open Data Structures*, [chapter 5](https://opendatastructures.org/newhtml/ods/latex2/hashing.html) and [chapter 11](https://opendatastructures.org/newhtml/ods/latex2/sorting.html).
- S7 · Python documentation for [binary search](https://docs.python.org/3/library/bisect.html) and [heap operations](https://docs.python.org/3/library/heapq.html). The lessons use the operations without requiring Python.
- S8 · Robert Sedgewick and Kevin Wayne, *Algorithms*, fourth edition, [§4.2 companion implementation](https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/TopologicalX.java#L45-L77).

### Further reading

- S4 · Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest and Clifford Stein, [Introduction to Algorithms](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/), fourth edition. The publisher confirms coverage of recurrence equations and hash tables. Specific passages were not reviewed.
