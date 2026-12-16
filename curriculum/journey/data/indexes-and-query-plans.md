# Indexes and query plans · Why did the big report get slower?

The front desk wants a count of bookings and the sum of their fees. One caller asks about room 7 over ten hours. Finance asks about rooms 1 through 90 for the whole season. Both reports select by **start time**. An earlier booking running into the window stays out.

A synthetic schedule has 100 rooms and 1,000 hourly starts per room. Every booking lasts 30 minutes. Rows were inserted one hour at a time in room order. The fee is in the booking row. The desk proposes an index ordered first by room, then by start.

## Choose a plan for each caller

Imagine two paper files. The ledger contains each booking and its fee in insertion order. The index lists room, start and a pointer back to the ledger. Would you walk the ledger once or look up each matching fee through the index? Estimate how many ledger entries each caller needs. Decide what would convince you to keep the extra file when every reschedule has to maintain it.

Read the request from the table or use the SQL below. Both callers want the booking count and total fees.

| Caller | Rooms included | First start included | Stop before |
|---|---|---:|---:|
| Desk | 7 | 30,000 | 30,600 |
| Finance | 1 through 90 | 0 | 60,000 |

The desk’s original code adds zero to each filtered column. Assume integer values throughout.

```sql
SELECT count(*), sum(fee)
FROM booking
WHERE room + 0 = 7
  AND start_min + 0 >= 30000 AND start_min + 0 < 30600;
```

For finance, replace the room comparison with `room + 0 BETWEEN 1 AND 90` and use the start window `[0, 60000)`. Try two changes separately. Remove the additions. Then give the rewritten query an index created with `CREATE INDEX by_room_start ON booking(room, start_min)`.

## Fix the answers before reading the clock

Room 7 contributes ten starts, from 30000 through 30540. Finance needs 90 × 1,000 = 90,000 rows. Using fees that repeat from 100 through 106 in insertion order, the expected sums are 1,028 and 9,270,001. Check both numbers for each caller after each change. If a query silently loses the final hour, its timing is useless. Even matching totals can hide a substitution. For the desk, compare the ten start times as well.

## Read the plan against the work

These measurements come from a warm, in-memory SQLite experiment on the synthetic schedule. All six timed cases used the same database with the index installed. The plain-column scans were forced with `NOT INDEXED`. Each median uses 12 timed runs after a warm-up. The work counters came from separate runs. A scan walks the table. An index search follows the ordered keys, then visits the table for each fee. An estimate is the planner's prediction of rows produced by the loop. Visits count entries examined, including those later filtered out.

| Caller and change | Access path | Estimated rows | Entries visited | Page cache hits | Median ms |
|---|---|---:|---:|---:|---:|
| Desk, additions | Scan | 81.9K | 100,000 | 466 | 2.107 |
| Desk, plain columns | Forced scan | 24.5K | 100,000 | 466 | 1.866 |
| Desk, plain columns | Index search | 15 | 10 | 25 | 0.0175 |
| Finance, additions | Scan | 81.9K | 100,000 | 466 | 6.480 |
| Finance, plain columns | Forced scan | 81.9K | 100,000 | 466 | 5.431 |
| Finance, plain columns | Index search | 1,408 | 90,000 | 180,294 | 19.455 |

Removing arithmetic leaves both scans visiting the whole ledger. For each query form, the scan counters matched those measured before installing the index. Keeping the additions still led the planner to scan. Removing them let it choose the index. For room 7 the engine can seek to the lower bound within one room and stop at the upper bound. Only ten fees need fetching.

For finance, the first key already spans most rooms. The estimate of 1,408 falls far short of the 90,000 matches. Following the pointers revisits ledger pages in room order while the ledger itself is arranged by hour. A page cache hit counts a reference, so the same page can contribute many hits. These numbers measure neither physical disk reads nor a production latency guarantee.

Try replacing `room = 7` with `room BETWEEN 7 AND 7`. Would the engine do the same work for the same ten answers? In this run the search used only the room bounds and visited all 1,000 entries for that room. Both the shape of the condition and the fraction selected changed between the desk and finance queries. These two examples cannot give you a universal cutoff for switching plans.

## Send the bill to the writers

The table occupied 465 pages. The extra index occupied 325 pages of 4,096 bytes each, about 1.27 MiB. Moving 1,000 consecutive bookings one minute later changed five table pages plus 105 index pages. Without the index only the five table pages changed. Changing only those fees touched five table pages either way. The index contains the start time and omits the fee. Changed pages alone do not tell you how many bytes reached disk.

For frequent short desk lookups I’d test this index alongside a finance scan. If you’re following the month, write down the plan you'd choose for each caller and the edit that gets more expensive. That's the decision for today.

## Optional · Can the index win the big report too?

What if the index also carried the fee? Predict what changes in the lookup and in the fee-only edit.

A **covering index** contains every value this query needs. In a separate trial, finance still counted 90,000 starts and summed 9,270,001 in fees. This time the search read the fees directly from the index. Compare each warm search with a scan of the same database.

| Index | Finance search | Finance scan | Index pages changed by 1,000 fee edits |
|---|---:|---:|---:|
| Room, start | 20.16 ms | 5.60 ms | 0 |
| Room, start, fee | 4.58 ms | 5.57 ms | 104 |

The wider index beat its scan and occupied 49 extra pages. In a separate file-backed trial including commit, the median fee batch took 1.83 ms with the wider index versus 0.68 ms with the narrower one. These are different experiments. Adding the times together would give a misleading service budget.

If reports dominate and fees rarely change, I’d test the covering index first. If fees change frequently, try the narrower index with a finance scan. If reschedules dominate and reads already meet their deadlines, test dropping the extra index. Replay the real mix and check confirmation deadlines in each case.

*Evidence.* The [query-plan experiment](../../../research/extensions/data.md#query-plans) records the data generator, counter definitions and limitations. The [Buttondown account](../../../research/investigations/placement.md#hold-the-promise-fixed) describes several changes together, so its reported improvement cannot isolate the effect of this index.

[Data Systems](README.md) · [Full sequence · decide which answers can be reused →](snapshots-and-cache-fills.md) · [Month · day 9](../month.md#week-2--keep-one-database-honest) · [Day 10 →](../performance/tail-latency-and-throughput.md)
