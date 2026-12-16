# A change in the winner on one machine

The lead ran the following local experiment on 15 December 2026. Can the same ordered-view obligation favor either incremental insertion or appending and ordering at read time? Yes, even when the keys and machine stay fixed. In this run the order of arrival and the interval between reads both mattered. These are measurements of the code below, separate from field evidence.

## What was held constant

Each stream contains each integer from 0 to 8,191 exactly once. Within consecutive blocks of width 1, 16 or 8,192 the values arrive in reverse order. Width 1 gives increasing input. The consumer may inspect the entire sorted list immediately after every 16, 512 or 8,192 arrivals, then relinquishes it before the next write. No concurrent reads, copying for retention, parsing, I/O or time to consume results are included. Every due view was checked against a sorted prefix in an untimed pass. No other intermediate state was observable.

- **Refresh** appends to one list, sorting it in place at every scheduled read. The next sort can reuse order in the prefix.
- **Insert** uses right bisection and list insertion every time.
- **Guard** first tries a cheap append at the end, falling back to the same insertion as above.

For block width *w*, elements in different blocks are already in relative order. In each reversed block every pair is inverted. Insert has to move past exactly (8,192 / *w*) × *w*(*w* − 1) / 2 existing list entries, ignoring reallocations. That is 0, 61,440 or 33,550,336 positions across the whole run. Guard skips searching at the head of each block but changes none of those movements. Refresh on ascending input revisits 16 + 32 + … + 8,192 = 2,101,248 entries across all scheduled sorts at the shortest interval, versus 8,192 at the longest. This is a sum of input sizes, not a count of physical copies.

## Results

Elapsed milliseconds for the whole stream, median of 21 runs in rotating order, CPython 3.9.6, Darwin arm64. The host was shared and no attempt was made to control scheduling or processor frequency.

| Block width | Read every | Refresh | Insert | Guard |
|---:|---:|---:|---:|---:|
| 1 | 16 | 4.643 | 1.371 | 0.867 |
| 1 | 512 | 0.825 | 1.342 | 0.881 |
| 1 | 8,192 | 0.741 | 1.416 | 0.893 |
| 16 | 16 | 4.772 | 1.466 | 1.674 |
| 16 | 512 | 0.942 | 1.429 | 1.607 |
| 16 | 8,192 | 0.825 | 1.451 | 1.633 |
| 8,192 | 16 | 4.901 | 9.859 | 10.088 |
| 8,192 | 512 | 0.854 | 9.900 | 10.144 |
| 8,192 | 8,192 | 0.750 | 9.900 | 10.095 |

At width 16, inserting won over repeated sorting with a view every 16 records and lost with a view every 512. Holding views at every 16 and making the *whole stream* reverse also flipped the result. The guard that helped ascending input added a branch to almost every middle insertion at width 16. The timed differences include Python branches, generator and interpreter costs as well as native list operations. The run cannot isolate any one cost. Small margins may move with the host. A best-only summary fails this contract even if it is faster.

The table does not locate a portable crossover or show that an individual refresh fits a latency budget. An importer with a tight maximum read delay should time that pause separately and include contention, data retention and real keys. A separate batch merge also deserves testing where the source already delivers runs. The measurement here compares only these three implementations.

## Reproduction

The following is original experiment code. XOR with a mask of low bits reverses the order within these power-of-two blocks. The display rounds to three decimals.

```python
from bisect import insort_right
from statistics import median
from time import perf_counter_ns

def build(stream, step, mode):
    seq = []
    for pos, x in enumerate(stream, 1):
        if mode == "refresh":
            seq.append(x)
            if pos % step == 0:
                seq.sort()
        elif mode == "guard" and (not seq or x >= seq[-1]):
            seq.append(x)
        else:
            insort_right(seq, x)
        if pos % step == 0:
            yield seq

n = 8192
modes = ["refresh", "insert", "guard"]
for width in [1, 16, n]:
    records = [i ^ (width - 1) for i in range(n)]
    for step in [16, 512, n]:
        samples = {m: [] for m in modes}
        for m in modes:
            for j, view in enumerate(build(records, step, m), 1):
                assert view == sorted(records[:j*step])
        for r in range(21):
            offset = r % 3
            for m in modes[offset:] + modes[:offset]:
                start = perf_counter_ns()
                for view in build(records, step, m):
                    pass
                samples[m].append((perf_counter_ns() - start) / 1e6)
        print(width, step, *(round(median(samples[m]), 3) for m in modes))
```

## Source notes

- Python Software Foundation, [bisect — Array bisection algorithm](https://docs.python.org/3.9/library/bisect.html), 3.9.25, opening paragraph and bisect_right / insort entries, accessed 15 December 2026. Right bisection puts a new equal key after existing ones. The module distinguishes the search for an index from linear insertion into a list. A worst-case step bound supplies no measured elapsed time for these streams. This is the archived 3.9 branch documentation, later than the patch version tested.
- Tim Peters, CPython, [Objects/listsort.txt](https://raw.githubusercontent.com/python/cpython/v3.9.6/Objects/listsort.txt), tag v3.9.6, “Intro” and opening comparison with samplesort, read 15 December 2026. The sort detects existing runs and merges them, sometimes requiring as few as one fewer comparison than elements. Movement, temporary storage and relative comparison cost complicate rankings. The historical comparison is with a different sorting algorithm. The figures above come entirely from the fresh local run.
- Python Software Foundation, [History and License](https://docs.python.org/3.9/license.html), 3.9.25, “PSF License Agreement for Python 3.9.25”, paragraphs 2–3, accessed 15 December 2026. Redistribution of Python itself carries notice and licence conditions, with changes to derivative versions to be summarized. No runtime, vendor implementation or extracts from that manual are included here.
