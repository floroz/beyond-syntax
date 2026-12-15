# Ordering · Should an importer pay to stay sorted after every write?

**Investigation judgment.** For one private import and one ordered handoff, start with append and a library sort at handoff. Test a guarded append with ordered insertion if most arrivals belong at the end or just behind it. For intermediate readers, count the distinct changed versions they must see. Try sorting and merging only the new records between those versions. A decisive question is how often several late arrivals can open the same gap together. In the original isolate below, that detail reversed the choice even at identical record count, number late, total displacement, lengths of ordered stretches and read schedule. A [second runtime](../review/algorithms.md#ordering) favored merging on both traces. A correct binary search alone predicts none of this.

## A decision someone actually faced

**Field report [1].** On 26 September 2020 Roman described rebuilding a database from about 100 million records in 30 GB of CSV. Loading a temporary all-text table took about 20 minutes. Cleaning and converting into the target with a text primary key was getting slower. The key represented a former 38-digit integer. The source was another database. Roman suspected immediate uniqueness checks, believed the data already unique and wanted to defer checking. Arrival order was unknown. The next day Roman reported that the old procedure had run for ten hours. That is the operator's report, with no profile isolating the cost of indexing.

Before changing anything, what would count as success? Roman later distinguished an equivalent uniqueness check from delivering a table with an explicit primary key. A temporary copy, space for another build, and the moment a duplicate can be rejected matter. Conversion can collapse distinct source values. Source uniqueness alone cannot settle target uniqueness. A deferred failure after ten hours falls to the operator. An absent constraint or a differently declared schema can affect downstream applications. The thread gives no proof of available scratch space, acceptable failure timing, absence of readers or a successful faster rerun.

**Alternatives knowable then.** Medcalf asked about order and tried changing cache size. Hipp proposed building unique indexes after loading, then, if the declared primary key mattered, copying in key order into the official schema. For the same declared target I would first compare directly loading that target against feeding it the same cleaned, staged rows in *target comparison order*, preserving the constraint in both. Include the preparatory sort, validation, scratch space, commit and handoff. A separate index on a private copy is another candidate only if its end state and failure timing meet the contract. Measure a second index separately. Two unrelated orders generally cannot both be obtained by presorting one stream. These are proposed tests, not outcomes of the thread.

**Counterevidence inside the report.** With a small cache Medcalf's synthetic ten-million-row statements took 197.973 s without `ORDER BY` and 14.937 s with it. With a much larger cache the pair was 21.598 s and 20.600 s. This is a useful challenge to any unconditional speedup claim. It is a poor estimate for Roman. The statements generated fresh random values, used a text destination and sorted a numeric expression, so even equivalence to the target key order is questionable. No matched input, repeat distribution or page trace is supplied. Both timed paths still had a primary key. This is a locality hypothesis for a database tree, **not a measurement of array insertion or deferred index creation**.

**A closer implementation decision [2, 3].** In July 2026 Sahitya Chandra changed Git's collection of untracked and ignored paths. Each loop previously filtered against the index and inserted into a sorted, duplicate-free list. The patch appends and then sorts and removes duplicates separately for each list. The important observation in the commit is that the directory producer already supplied sorted entries in practice. With compatible comparisons and an initially empty destination, filtering preserves their order. The feared suffix movement should then be absent. The patch makes the caller less reliant on that producer's behavior. It supplies no measured speedup. The loop consults the index, so deferral does not turn a membership check against the accumulating list into a linear scan.

A serious rival for that case is to append only increasing names, skip adjacent equal names and switch to a general solution on the first decrease. That buys a linear ordered path at the price of an extra invariant, handling comparisons consistently, and testing the fallback. Append then deduplicate may retain many duplicates until the end. A duplicate-eliminating path importer and an importer that must retain every event do **different jobs**. The mechanism transfers. The output rule does not.

## Fix the result before counting work

**Model and worked deductions.** Take immutable records with a normalized key and unique, immutable source ID. Require ascending `(key, ID)`, keeping every record. IDs stay fixed across permutations. Use ranks 0 through n−1 of those pairs as compact stand-ins. Hold representation, comparator, key extraction, retention and consumer behavior fixed within a comparison. If a business rule uses arrival order to break ties, permuting ties changes the target. Preserve the original sequence field or explicitly change the experiment. Reject or normalize incomparable values first.

A checkpoint after write m requires an exact ordered view of the first m accepted records, with no intervening write during its use. The timed experiment requires the whole dense array ready for indexing. No reader keeps a copy. In another contract an ordered iterator suffices. In still another the result must remain available across future writes. Keeping an old snapshot alive can force extra memory or copying even for eager insertion. A caller that just wants the smallest record has a weaker contract.

Distinguish three clocks.

- The writer waits to finish accepting a record. If acknowledgment promises immediate visibility, the work needed for that visibility belongs here, even when a background thread does it.
- A reader waits from its request until it can use the promised result. Measure the first row and completion separately. One fresh read followed by a thousand reads of that same version can pay the preparation cost once. A thousand reads separated by writes can pay it a thousand times. If all rows must be transmitted after every write, even perfectly maintained order still emits `1 + … + n = n(n+1)/2` rows.
- A consumer that cannot retract output needs proof that no future record precedes it. After seeing 4 and 7, streams ending in 1 or 9 are still possible. No amount of local sorting certifies 4 as the final first row. End of input, a lower bound on future keys covering ties, or known heads of all ordered streams can supply that proof. A smallest-so-far result is usable sooner only under a different promise.

### Exact work for continuous insertion

Start with an empty packed array growing at its right edge. Immediately before write t it has `m = t−1` entries. Find the gap at index p, where p old records precede the new one. The `m−p` entries to its right must each move one slot. Define `d_t = m−p`. One old record moves once for each later record that outranks it. Thus the sum `I = Σ d_t` counts exactly the inverted pairs in arrival order. Movement here means displaced old slots, excluding writing the new slot, growth and temporary storage. A block copy can move many slots in one call. Multiplying I by slot width gives logical payload displaced, not measured bus traffic. Moving references differs from moving complete rows [4].

| Arrival, distinct ranks | Old slots shifted | Comparisons to locate the gap |
| --- | ---: | --- |
| Increasing | 0 | n−1 with a last-element guard |
| Decreasing | `0+1+…+(n−1) = n(n−1)/2` | One failed guard per noninitial arrival, then up to `⌈log₂(m+1)⌉` each for bisection |
| Uniform random permutation | Expected `n(n−1)/4` | At most the same guard and bisection bound |

For the expectation, each pair has probability one half of arriving inverted. No assumption of independent pairs is necessary. For the comparison bound, each probe leaves at most half the remaining records. With eight ranks, increasing order takes seven guards and zero shifts. In reverse it takes seven guards and, for the midpoint loop below going left each time, `1+2+2+3+3+3+3 = 17` probes and 28 shifts. A front guard would cut reverse comparisons to a further seven and still move 28 slots. Without the tail guard even ordered input can pay logarithmic search per item [5]. Scanning backward can instead spend at most `I+n−1` comparisons and exploit very small displacements.

A million records in reverse displace 499,999,500,000 slots. If each holds an eight-byte reference that is 3,999,996,000,000 logical bytes before growth. Doubling a full array copies a geometric series totaling less than 2n old slots over n appends, though a single resize can still copy nearly the whole prefix. That amortization says nothing about shifts. If every d is at most w, shifts are at most `(n−1)w`. An event being ten seconds late gives no such bound without knowing how many records fell between the keys. Count rank distance and its tail, including isolated large moves that can break a write deadline.

**Limit of the deduction.** A circular array can shift the shorter side [4]. Reverse arrivals can then go at the front cheaply. A tree or blocked index can avoid rewriting the whole suffix but changes memory layout and access. Test it if ordered iteration suffices and displacement is high. Include materializing a dense array if that remains required. Treating every sorted collection as this packed array would invalidate the comparison.

### What the alternatives actually defer

**Order once.** Append costs n placements plus growth. For a concrete comparison sort with n a power of two, merge adjacent singleton runs in balanced rounds, writing each round into a second array. Combining sizes a and b takes at most `a+b−1` head comparisons, since each comparison emits one item and the last side can drain unopposed [4]. Over `log₂ n` rounds there are `n log₂ n` output placements, at most `n log₂ n−n+1` comparisons and n scratch slots. On fully ordered or reversed halves of equal size, one side drains after half the combined length in comparisons, giving `(n/2) log₂ n` comparisons for this unoptimized algorithm. A run-aware sort can instead recognize an increasing sequence with n−1 comparisons or recognize a strictly decreasing sequence and reverse it in linear work. Equal keys complicate reversal if stability matters [6, 7]. Maximum inversions can therefore coincide with an exceptionally easy final sort. A blocking sort delays the first read until completion if started at that read.

**Merge batches.** Keep a sorted prefix of m records and b new records. If the combined sequence is still ordered, do nothing. Otherwise sort just the new b and merge. One implementation copies the tail to scratch and fills from the back with the greater remaining item. Stop when the tail runs out. The old prefix that remains is already in place. If h old records exceed the smallest new key, the merge writes exactly `h+b` slots, beyond copying and sorting the tail, using b scratch slots plus the tail sort's workspace. Each old record in that suffix moves once even if many new records precede it. In contrast, inserting one at a time can move all h records b times, plus shifts within the batch. If the whole batch belongs in one gap, a single block insertion can be much cheaper than comparing and assigning records individually. All these options preserve the checkpoint result.

Beware a fresh full copy every batch. For `k=n/b` equal batches, materializing each prefix into a new destination including the first costs `b(1+…+k) = n(k+1)/2` placements beyond preparing batches. Even a backward merge approaches that cost when every new batch goes before the old prefix. If readers accept a stream, retain sorted runs and compare their heads. With k nonempty runs a tournament can initialize a winner in k−1 comparisons and update along at most `⌈log₂ k⌉` levels per emitted record in a balanced tree. That buys a prompt first row once all runs are ready, with O(k) head state plus underlying records and buffers. Every fresh traversal pays again. Alternatively merge equal-sized runs as they accumulate. Each time a record is recopied its run doubles, so over k equal batches it participates in at most `⌊log₂ k⌋` such merges before final consolidation. The remaining runs, memory during merges and occasional large consolidation still need budgeting.

**Keep one winner.** For a nonempty append-only stream compare the candidate against each incoming record, keeping the smaller under the same total order. Induction on prefix length gives the exact smallest record at each cut with n−1 comparisons, one retained candidate and no suffix moves. Every other item must lose at least one pairwise comparison to rule it out for arbitrary distinct inputs. Return an explicit empty result before the first record. If the winner can expire, the runner-up may be gone. A request for all ties, a second result or later export breaks this plan unless retained source data can be revisited at acceptable cost. A separate minimum alongside an unsorted buffer can meet a prompt first-row deadline while leaving the full export to sort later. Count that buffer.

## Does a predicted crossover survive a replay?

**Original synthetic measurements, 2026-12-15.** I ran the JavaScript below in a V8 isolate. The exact build, hardware and competing load were unavailable. Same 16,384 distinct integer ranks throughout. Each run starts empty. Before timing, every checkpoint of every variant was checked against a separately sorted copy of the input prefix, including length and all values. Timed runs read the middle element and accumulate a checksum, so full transfer and retaining a snapshot are excluded. All rows below report **microseconds per entire import**, rounded medians of seven group means. Millisecond clock, adaptive repetitions, rotating method order and three warm-ups after validation. These are exploratory comparisons, neither latency percentiles nor recommendations for a batch size.

- **Insert** checks the last rank, then uses binary search and a single-item array splice for late records.
- **Sort** appends and flags any adjacent decrease. At a required read, it sorts the whole array only if flagged. With one final read this is ordering once.
- **Merge** uses the same flag, sorts a copy of the new tail at a dirty checkpoint and merges backward, leaving the untouched prefix alone. At the first checkpoint it uses the same sort as Sort.

For positive g, divide the ascending ranks into blocks of 16g, moving the first g in each block to its end in order. At g = 1 the first block arrives as `1,2,…,15,0`. Exactly 1,024 arrivals in each positive-g trace are behind the maximum so far, each by 15g ranks. A larger g simultaneously creates longer ordered stretches. The following comparisons test those combined effects.

| Arrivals | I | Writes per required read | Insert | Sort | Merge |
| --- | ---: | ---: | ---: | ---: | ---: |
| Ascending | 0 | 16,384 | 35 | 35 | 35 |
| g = 1 | 15,360 | 16,384 | 86 | 344 | 344 |
| g = 16 | 245,760 | 16,384 | 94 | 188 | 188 |
| g = 128 | 1,966,080 | 16,384 | 172 | 172 | 172 |
| g = 1,024 | 15,728,640 | 16,384 | 813 | 172 | 172 |
| Descending | 134,209,536 | 16,384 | 6,500 | 164 | 172 |
| g = 1 | 15,360 | 256 | 82 | 3,750 | 359 |
| g = 128 | 1,966,080 | 256 | 164 | 531 | 86 |
| g = 1,024 | 15,728,640 | 256 | 781 | 500 | 133 |
| g = 1,024 | 15,728,640 | 32 | 813 | 3,250 | 563 |
| g = 1,024 | 15,728,640 | 16 | 813 | 7,000 | 1,063 |
| g = 1,024 | 15,728,640 | 8 | 813 | 14,000 | 2,000 |

**Reading the numbers.** The late fraction cannot distinguish the second and fifth rows. I predicts the eager shifts exactly, but the costs per slot and the competing sort also change. At g = 128 with one read, group means ranged from 172 to 172 for Insert and 164 to 180 for Sort at this clock resolution. There is no defensible precise threshold. With g = 1,024 and b dividing 1,024, the last 1,024 values all belong before the same 15,360 older records. Backward Merge rewrites those old slots `1024/b` times. At b = 32 it beats Insert and at 16 it loses, even though its old-slot count at 16 is only 983,040 versus 15,728,640 for Insert. The implementations use different movement primitives. Dividing by counts and declaring a universal price for one move would fail.

**Challenge the winner.** I added a fast path to Merge. After sorting the incoming tail, find the gap for its first value. If its last value also fits, truncate the temporary appended tail and insert the sorted block there with one native splice. Otherwise keep the backward merge. With g = 1,024 and b = 16 this changed Merge from 1,063 to **117** microseconds against 813 for Insert in the rerun. Group means for optimized Merge spanned 109–117. At b = 8 the rerun gave 172 against 813. The apparent crossover between 16 and 32 was real for the first implementation and vanished under this rival. Neither observation establishes the engine's internal byte-copy strategy.

**A tighter control.** Withhold 1,024 ranks, send the rest ascending, then send all withheld ranks ascending. In trace A withhold `7680+j` for `0 ≤ j < 1024`. In B withhold `16j+7` for j below 512 and `16j+8` thereafter. Both have two ascending runs of lengths 15,360 and 1,024, one adjacent decrease, the same late fraction and exactly **7,864,320** inversions. The jth withheld value x moves past `15360−x+j` earlier ranks. For A this is always 7,680. For B distances of paired indices j and 1023−j sum to 15,360. Hence even the *mean displacement among late records* matches.

| Trace | Writes per read | Insert | Sort | Merge with gap check |
| --- | ---: | ---: | ---: | ---: |
| A, one gap | 256 | 438 | 469 | 66 |
| B, scattered | 256 | 438 | 500 | 105 |
| A, one gap | 16 | 438 | 6,500 | 90 |
| B, scattered | 16 | 438 | 7,000 | 563 |

At 16, all seven rounded Insert means for A were 438 and B ranged from 438 to 469. Merge ranged from 90 to 98 for A and 563 to 594 for B. For A each batch fits one gap. For B every group of 16 interleaves old ranks and triggers the fallback. The distribution of overlap lengths changes too. This distinguishes the implementations without isolating the cost of the branch alone. It also suggests the next measurement on actual traffic. For each interval between fresh reads, record how often the sorted additions fit one gap, how long the overlapping suffix is, and the number of rank crossings avoided by moving it once. Capture comparison cost and movement throughput separately. A [later replay](../review/algorithms.md#ordering) tried a stronger alternative. Open a gap above the **largest** addition with a single block move, then merge backward through only the interleaved span. For B at 16 writes per read this took 133 μs per import against 594 for the original merge and 813 for insertion on that runtime. Check scratch space, native call limits and first-read time before adopting it.

**Limit.** The schedule fixes the latest acceptable preparation point. A method may prepare earlier. For example, on the g = 1,024 trace a merge every 1,024 writes with a read at each such boundary took 82 microseconds in an additional run. An importer with only a final read could also do that preparation and omit the extra reads. Comparing only the first six rows cannot establish the fastest possible final-only importer. Small integers, aligned cuts, favorable runs, one engine, time quantization and no garbage collection controls all restrict transfer. The experiment did not measure memory peaks, per-operation delays, cold starts or a real service.

## Moving the decision to another setting

**Independent documented reversal [8, 9].** PostgreSQL 18 recommends loading a fresh table before building indexes. When loading into a serving table it explicitly raises costs to existing users and the loss of immediate uniqueness checks. Its discussion of ordered retrieval gives the other side. Fetching most rows can favor a sequential scan and sort even with an index available. A matching B-tree can produce a small leading page without first examining all qualifying input. For repeated live requests for the first few rows after writes, test maintaining that index. For a private whole-table build, test creating it once. Preserve matching column directions, tie-breaker and null ordering. These are planner considerations and a change of physical structure, not an array timing law.

**Batches in a working system [10].** In ClickHouse's UpClick benchmark, simulated monitors could not conveniently accumulate client batches. The authors report stopping the synchronous run after roughly five minutes as active parts approached a configured limit, while their two runs with buffering and acknowledgment after flush stayed below eight active parts during the reported hour. Sorting and writing parts at flush shared work. Early acknowledgment on buffering had weaker error and visibility behavior. Comparing that early acknowledgment to a completed ordered write would reward moving the deadline. The report contradicts itself on the rate, so use the mechanism and qualified observation only.

**Decision procedure, editorial judgment.**

1. Identify the first consumer, including uniqueness checks or intermediate membership queries inside the import. Record the required cuts, row count each reader really needs, maximum acceptable write delay, time to first row, completion deadline, memory and scratch limits. Determine whether late rejection, stale data or an iterator is acceptable. A frequent reader of unchanged data need not trigger frequent reordering.
2. Shadow the actual normalized keys and retain the same source IDs. For each arriving rank count prior greater ranks, for example by scanning short samples or by counting prior ranks in a tree of frequency sums offline. Track the maximum as well as total, run lengths, ties, long shared string prefixes, dirty versions, overlap and single-gap frequency. Include rare replay and backfill episodes. Administrative imports can reverse the order seen on a normal day.
3. Replay each exact trace at the observed cuts. Vary only the cut schedule, then only arrival permutations, then representation in separate trials. Include guarded insertion, a once-per-dirty-version library sort, an overlap-aware merge and, where permitted, a fresh iterator over sorted runs. Verify equal IDs in order, same failure behavior, empty inputs and tie handling before timing. Use the same key caching, persistence and consumer work. Compare precomputed keys with recomputation separately [5].
4. In a counting pass separate comparisons, bytes per displaced slot, growth, sorted tail lengths and bytes re-emitted. In an uninstrumented pass randomize trial order, repeat on the deployment runtime at cold and warm starts, measure peak live memory, temporary disk, per-write delay, time from each request to first usable result, completion and total work. Record slow quantiles and worst observed deadline misses. To explain a difference, compare measured comparator cost × comparison count, movement costs by block size and primitive, plus allocations and publication work. Treat unexplained time as a reason to profile, not a fitted constant to extrapolate.
5. Reject candidates that violate visibility or resource limits. Stop when the simplest remaining one meets the budgets with headroom on representative and adverse traces and a rival's repeatable benefit would not pay for its added complexity. If the differences are inside run-to-run variation, report a tie. Reopen when reader obligations, overlap, payload layout or size change. If no version fits in memory, test external runs including spill and merge I/O. If observed end-to-end delay rises while per-operation costs stay steady, hand the measured service times and arrival pattern to a capacity investigation.

## Evidence ledger

All items and associated rights pages below were accessed **2026-12-15**. Notes describe the scope actually read. The measurements above are original work independent of these sources.

1. **Roman (moskvich412), Keith Medcalf and Richard Hipp, [slow import of CSV files](https://sqlite.org/forum/info/9a40850f6da89b86?t=c), SQLite User Forum, 2020-09-26 to 2020-09-30.** Read the public thread, especially posts 1–9, 12–16. Posts 1, 6, 9 and 13–14 give the operator's staging, uncertainty about order, long run and preference for explicit schema. Posts 3–4 show the two shell transcripts identifying SQLite 3.34.0 with build stamp 2020-09-26, a small-cache setting of 1,000 and the four elapsed times. Post 7 describes the larger cache as about 4 GB and gives the author's page reuse explanation. Post 12 distinguishes building indexes afterward from producing a final declared schema. Posts 15–16 flag exceptions to treating unique indexes and primary keys as interchangeable. Contributor reports, no supplied source CSV, controlled rerun or independent verification. Forum content reuse terms not established.
2. **Sahitya Chandra, [wt-status: avoid repeated insertion for untracked paths](https://kernel.googlesource.com/pub/scm/git/git/%2B/7b2648f7454e4d2bfbb78e303ec23d9997e4c985%5E%21/), Git commit `7b2648f7454e4d2bfbb78e303ec23d9997e4c985`, authored 2026-07-18, committed 2026-07-19.** Read full public commit message and diff, `wt-status.c` hunk starting at old line 832, `wt_status_collect_untracked`. Both filters stay in the loops. Each destination is finalized separately just after collection. The author explicitly qualifies the initial quadratic suspicion because upstream ordering should avoid shifting. No timing data or proof across all producer options. I did not audit the producer or subsequent releases.
3. **Git project, [api-string-list](https://git-scm.com/docs/api-string-list), manual marked last updated in 2.3.10, 2015-09-28.** Read API description, Note immediately after the example, Functions for sorted and unsorted lists and Data structures. The note warns that checking each new value against an unsorted list can reintroduce quadratic work. Insert can return the existing entry for a duplicate. Appending and later removing consecutive duplicates separates two obligations. The backing array has a separate allocation count and comparisons can be customized. Historical API documentation, not documentation of the later `sort_u` helper or a measured complexity for the specific change in [2].
4. **Pat Morin, [Open Data Structures (in pseudocode)](https://opendatastructures.org/ods-python.pdf), edition 0.1Gβ, undated title page.** Read selected PDF passages, title, §2.1.1 `add(i,x)` (PDF page 45), §2.1.2 Lemma 2.1 (47), §2.4 Figure 2.3 and adjacent insertion analysis (54–55), §11.1 merge discussion and Theorem 11.1 (232–233). Page counts here include cover. The insertion first ensures space and then shifts positions i through n−1. The resize lemma charges growth across a sequence, while a circular deque can choose a shorter side. The merge bound charges a comparison only while both inputs remain. This supports separate counts under a unit-cost model. It does not specify native splice throughput. **Archive candidate** under CC BY 2.5 Canada, see rights notes.
5. **Python Software Foundation, [bisect — Array bisection algorithm](https://docs.python.org/3.12/library/bisect.html), documentation labeled Python 3.12.16.** Read module introduction, `bisect_left`, `bisect_right`, `insort_left`, `insort_right` and Performance Notes. The boundary determines which side of equals receives a new value. The library separates position search from list insertion and discards computed search keys between calls. This motivates caching comparison keys and counting movement independently. The linear insertion warning is an upper-order characterization, not a claim that appending shifts a full list. No JavaScript implementation claim.
6. **CPython project, [Objects/listsort.txt](https://raw.githubusercontent.com/python/cpython/v3.12.0/Objects/listsort.txt), tag v3.12.0.** Read lines 1–46, 49–157, 190–228 and 298–349. The design note contrasts pointer copying with comparison expense, reports up to half a list of temporary pointers for merging and gives historical ascending and descending comparison counts of 32,767 for 32,768 elements. Strict descent permits reversal without flipping equal elements. Short runs can be extended by binary insertion. The tagged text describes Powersort for scheduling merges. The older tables compare two sort implementations, not online insertion versus bulk import. No reason to carry its workspace or timing constants to a different engine or keyed records.
7. **Nicolas Auger, Vincent Jugé, Cyril Nicaud and Carine Pivoteau, [On the Worst-Case Complexity of TimSort](https://drops.dagstuhl.de/storage/00lipics/lipics-vol112-esa2018/LIPIcs.ESA.2018.4/LIPIcs.ESA.2018.4.pdf), ESA 2018, LIPIcs 112, article 4, published 2018-08-14, [publisher record](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ESA.2018.4).** Read abstract, §1, Figure 1, conclusion of the proof of Theorem 1 and Theorem 7 through Lemma 8 on p. 4:8, plus publisher license and date fields. The analysis uses the number ρ of contiguous monotone runs. With one run there is no merge. For more, the proof separates sequences of stack actions and bounds a group of merges against the length of the incoming run using geometric size growth. The resulting bound is `O(n+n log ρ)` for the variant analyzed. I did not independently verify every lemma. This is a different parameter from inversions and a historical algorithm, not a guarantee about the V8 built-in or the later merge policy in [6]. **Archive candidate** under CC BY 3.0 Unported.
8. **PostgreSQL Global Development Group, [Populating a Database](https://www.postgresql.org/docs/18/populate.html), PostgreSQL 18, §14.4.3 Remove Indexes, §14.4.5 Increase maintenance_work_mem and §14.4.9 Some Notes about pg_dump.** Read the fresh and existing table advice, maintenance memory paragraph and dump guidance. A fresh build can load and then construct indexes. Existing users lose access paths during a rebuild and deferral removes immediate duplicate checks. Index construction can benefit from maintenance memory separately from the copy. Guidance conditional on database state, with no workload timings. **Archive candidate** under the PostgreSQL License.
9. **PostgreSQL Global Development Group, [Indexes and ORDER BY](https://www.postgresql.org/docs/18/indexes-ordering.html), PostgreSQL 18, §11.4, paragraphs 1–3 and final multicolumn example.** Read section in full. An ordered access path competes with reading sequentially and sorting. Returning many rows and returning only the leading rows imply different I/O and startup work. Reversing a multicolumn scan reverses both directions, so a partially reversed requirement can need different ordering. The section describes possibilities, not a promise of any particular query plan. **Archive candidate** under the PostgreSQL License.
10. **Tom Schreiber and Tony Bonuccelli, [Asynchronous Data Inserts in ClickHouse](https://clickhouse.com/blog/asynchronous-data-inserts-in-clickhouse), 2023-08-01, page also contains later updates.** Read text of Example application and benchmark setup, Synchronous inserts benchmark, Asynchronous inserts description including multiple buffers, Default return behavior including Benchmark, and Fire-and-forget return behavior including Disadvantages. Their simulated UpClick writers sent small observations. The waiting mode delayed acknowledgment until the buffer was sorted and stored. They configured flush at one second, 1 MB or 450 queries, whichever came first. Separate settings, nodes and partitions complicate effective grouping. The synchronous description says both 200 per ten seconds and about 200 per second. I did not resolve this, digitize charts or rerun their generator. The run summaries in the prose support a mechanism and illustrate observability costs, not a portable rate, default setting or controlled algorithm comparison.

### Rights checks and archive handoff

- **Pat Morin, [Open Data Structures](https://opendatastructures.org/), undated, About final paragraph and Pseudocode edition links.** Read the project statement explicitly covering text and source, and followed its license link to **Creative Commons, [Attribution 2.5 Canada](https://creativecommons.org/licenses/by/2.5/ca/)**, deed, freedoms, terms and attribution notes. Save the PDF in [4] with title, edition, author, source link, supplied notices, license link and any change notice. The linked license is the Canadian 2.5 version.
- **Creative Commons, [Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/)**, deed, freedoms, terms and attribution notes. The publisher record in [7] identifies this version and the article carries its authors' copyright and CC BY notice. Keep those, title, venue, DOI and license link with the PDF and flag modifications. Both deeds permit copying and adaptation including commercial use with appropriate attribution, no implied endorsement and no additional restrictions. These are summaries, not a review of every third-party right.
- **PostgreSQL Global Development Group, [License](https://www.postgresql.org/about/licence/), copyright notices 1996–2026 and 1994, paragraphs under PostgreSQL License.** Read grant, liability exclusion and warranty disclaimer. Documentation is explicitly covered. For [8–9] preserve the complete copyright notices, permission paragraph and both following paragraphs in every copy. Archive the versioned documentation text separately from site chrome. No copies were made as part of this investigation.
- **Unread leads, excluded from evidence.** The directory producer behind [2], SQLite page-level traces for Roman's particular import, the paper on Powersort cited in [6] and the UpClick generator behind [10] remain unexamined. The traces may never have been collected. No reuse grant is inferred for other material from public access.

## Reproduction notes for the original replay

This is the measured baseline with the output function changed to `console.log` and the supplied 14 ms calibration target made the default. Use fresh isolates for the separate groups below. The calibration doubles repetitions until one group takes at least the target. Each measured group yields a mean. The output shows minimum, median and maximum of seven such means. The sorted-copy comparison is outside timing and uses the same numeric sort primitive as Sort. It checks consistency across strategies, without independently certifying the engine's sort. All tested sizes are exact multiples of the requested intervals. The midpoint operation assumes small indices.

```js
const bench = (N, values, steps, reps=7, target=14)=>{
const cmp=(a,b)=>a-b
function replay(xs,b,mode,check=false) {
 let a=[],sum=0
 for(let l=0;l<xs.length;l+=b){
   let dirty=false
   for(let j=l;j<l+b;j++) {
     const x=xs[j], m=a.length
     if(mode===0 && m && x<a[m-1]){
       let lo=0,hi=m
       while(lo<hi){const mid=(lo+hi)>>>1;if(x<a[mid])hi=mid;else lo=mid+1}
       a.splice(lo,0,x)
     } else {
       if(mode!==0 && m && x<a[m-1])dirty=true
       a.push(x)
     }
   }
   if(dirty) {
     if(mode===1 || l===0) a.sort(cmp)
     else {
       let tail=a.slice(l).sort(cmp)
       let p=l-1,q=tail.length-1,k=a.length-1
       while(q>=0)a[k--]=p>=0 && a[p]>tail[q]?a[p--]:tail[q--]
     }
   }
   if(check){let truth=xs.slice(0,l+b).sort(cmp); if(a.length!==truth.length||truth.some((v,i)=>a[i]!==v))throw Error('wrong')}
   sum+=a[a.length>>>1]
 }
 return sum
}
let acc=0
for(let d of values) {
  let xs=Array.from({length:N},(_,i)=>d<0?N-1-i:d===0?i:(i+d)%(16*d)+16*d*Math.floor(i/(16*d)))
  for(let b of steps){
    let data=[[],[],[]],loops=[1,1,1]
    for(let i=0;i<3;i++){replay(xs,b,i,true);for(let z=0;z<3;z++)acc+=replay(xs,b,i)}
    function measure(i,r){let t=Date.now(); for(let j=0;j<r;j++)acc+=replay(xs,b,i); return Date.now()-t}
    for(let i=0;i<3;i++){while(measure(i,loops[i])<target)loops[i]*=2}
    for(let z=0;z<reps;z++)for(let m=0;m<3;m++){let i=(z+m)%3;data[i].push(measure(i,loops[i])*1000/loops[i])}
    console.log({d,b,loops,times:data.map(a=>{a.sort(cmp);return [a[0],a[reps>>1],a[reps-1]].map(Math.round)})})
  }
}
console.log(acc)
}

bench(16384, [0,1,16,128,1024,-1], [16384,256])
// Separate groups
// bench(16384, [128,1024], [4096,1024,512,128,64])
// bench(16384, [1024], [32,16,8])
```

For the gap-aware rerun, enclose the two lines starting with `let p` and `while(q` in the following branch, just after sorting the tail. The cap bounds the argument list in this test. Then run `bench(16384, [1024], [1024,256,32,16,8])`.

```js
let lo=0,hi=l
while(lo<hi){const mid=(lo+hi)>>>1;if(tail[0]<a[mid])hi=mid;else lo=mid+1}
if(b<=4096 && (lo===l || tail[b-1]<a[lo])){
  a.length=l
  a.splice(lo,0,...tail)
} else {
  let p=l-1,q=tail.length-1,k=a.length-1
  while(q>=0)a[k--]=p>=0 && a[p]>tail[q]?a[p--]:tail[q--]
}
```

For the tighter control retain that branch, add the following just before the loop over `steps`, and run `bench(16384, [1,2], [256,16])`. Here d selects A or B instead of specifying g.

```js
let missing=new Set(Array.from({length:1024},(_,j)=>d===1?7680+j:16*j+(j<512?7:8)))
xs=Array.from({length:N},(_,i)=>i).filter(x=>!missing.has(x)).concat([...missing])
console.log([...missing].reduce((s,x,j)=>s+15360-x+j,0))
```
