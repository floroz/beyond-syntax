# Indexes and query plans

Look up *lemon* in a cookbook and you might turn to six pages to check the cooking times. Try *salt* and you might as well read straight through the book. How would that change if the index listed the cooking times too?

Here's the same choice at a conference center. A database **index** lists bookings in a useful order and gives you a way to find each original row. Look closely at the two records for one booking.

| Where you look | Room | Start minute | End minute | Fee | Booking ID |
|---|---:|---:|---:|---:|---:|
| Index | 7 | 30,000 | — | — | 50007 |
| Table | 7 | 30,000 | 30,030 | 105 | 50007 |

You can find the booking in the index. To collect its fee you still have to follow the ID back to the table. The database decides how to get your answer. Its set of instructions is the **query plan**.

## The lab · Two questions about the same table

The front desk wants to check a single room's fees. Finance wants a report for most of the building. Would you use the same plan for both?

This is a measured SQLite experiment on a synthetic schedule. The table, called `booking`, contains 100,000 rows. Each row has a room number, a start and end in minutes, and a fee. There are 100 rooms. Every room has 1,000 half-hour bookings, one starting each hour from minute zero. Booking IDs start at 1 and follow the insertion order, one hour at a time, in room order from 1 to 100. Fees cycle from 100 through 106 in that order.

Both queries count bookings and add up fees. Include a row only if it **starts** in the window. An earlier start stays out even if some of the booking falls inside.

| Query | Rooms | First minute included | Stop before |
|---|---|---:|---:|
| Narrow | 7 | 30,000 | 30,600 |
| Broad | 1 through 90 | 0 | 60,000 |

Here's the narrow query. `WHERE` picks the rows. `COUNT(*)` counts them and `SUM(fee)` adds their fees.

```sql
SELECT COUNT(*), SUM(fee)
FROM booking
WHERE room = 7
  AND start_min >= 30000 AND start_min < 30600
```

For the broad query use `room BETWEEN 1 AND 90`, including both ends, and change the time limits to 0 and 60,000.

You can read the table straight through, called a scan, or search the index ordered by room and then start. Sketch the next two table IDs you'll visit after 50007 if you follow the index for room 7.

**How many fees must each query collect? Which plan would you bet finishes sooner for each request?** Keep your bets separate from what you think SQLite will pick.

<details>
<summary>Interactive experience · Follow the fee back to its booking</summary>

Set a slice of the room-ordered index beside a grid of bookings with one row per hour and one column per room. Open 50007, pick a plan for the desk and step through a few visits. Trace each fee to its table cell. The scan passes through neighboring rooms. An index step follows the next matching entry to its booking ID. Zoom out to see the rest of the route, then choose again for finance.

Keep the predicted plans beside the returned counts, fee sums and ten narrow starts. Reveal SQLite's actual choices and their matched forced scans only after both predictions. Compare estimated rows, visits, cache hits and warm median time separately. Let the reader request one example page twice to see how a hit is counted.

Generate the grid and representative paths locally from the synthetic schedule. Label them as illustrations. Replay the lab's recorded results for the two fixed queries. The lab supplies aggregate counters, so the picture cannot identify the particular pages it hit or predict timing for other windows.

</details>

After 50007 come **50107 and 50207**. The next hour for the same room is 100 rows away. Reading the table straight through visits 50008 next.

Room 7 contributes ten starts, from 30,000 through 30,540 in steps of 60. The broad query takes 90 × 1,000 = 90,000 rows. The fee sequence gives sums of **1,028** and **9,270,001** respectively. Check those pairs after every change. Even matching sums can hide a swapped row, so for the narrow query I'd check the ten starts too.

## Give the planner a choice

SQLite chose the index for **both queries**. To see how well it chose, the experiment also forced a scan of the same queries with `NOT INDEXED`.

The rows labeled *additions* answer a separate question. What if the developer writes `room + 0 = 7` and `start_min + 0 >= 30000`, adding zero to every filtered column? All the values and comparisons here are integers, so the answers stay the same. Without the index both forms scanned the table. With the index installed, SQLite still scanned for the additions.

Compare the two **plain** rows for each query to see what the index bought you. The visits column counts table rows or index entries examined, including any later discarded. The estimate predicts how many rows that part of the plan will produce before the final count and sum.

| Query | Plan | Estimated rows | Entries visited | Page cache hits | Median ms |
|---|---|---:|---:|---:|---:|
| Narrow, additions | Scan | 81.9K | 100,000 | 466 | 2.107 |
| Narrow, plain | Forced scan | 24.5K | 100,000 | 466 | 1.866 |
| Narrow, plain | Index search | 15 | 10 | 25 | 0.0175 |
| Broad, additions | Scan | 81.9K | 100,000 | 466 | 6.480 |
| Broad, plain | Forced scan | 81.9K | 100,000 | 466 | 5.431 |
| Broad, plain | Index search | 1,408 | 90,000 | 180,294 | 19.455 |

All six timings came from the same indexed, in-memory database. Each median covers 12 runs after warming up. The work counters came from separate runs. Each scan's counters matched its counterpart before the index was installed.

Removing the arithmetic helped even when SQLite still read the entire table. For the narrow search, SQLite could jump straight to room 7 at minute 30,000 and stop before 30,600. Ten index visits and ten fees fetched from the table took 0.0175 ms in the median run, compared with 1.866 ms for the plain scan.

For finance the advantage switched sides. The index examined 10,000 fewer entries than the scan and took **19.455 ms against 5.431 ms**. SQLite expected 1,408 rows and got 90,000. Picture those jumps of 100 rows, over and over, then a return to the first hour for the next room.

How can there be 180,294 hits in a table of 100,000 rows? A **page** is a block of database contents. Each time SQLite finds a requested page already in its cache, that's a hit. Returning to the same page a hundred times can add a hundred hits. Those repeated lookups help explain why a scan could win. The counters can't tell us which part took the most time or how often a physical disk was read.

## Who pays for the index?

The table occupied 465 pages. The extra index took 325 more at 4,096 bytes each, about 1.27 MiB. In separate tests, shifting 1,000 consecutive bookings one minute later changed five table pages plus 105 index pages. Without the index only the five table pages changed.

Changing just the fees touched five table pages either way. The index has no fees to update. These counts compare page contents before and after the edit. The amount written to disk can differ.

For frequent short lookups I'd try the room-and-start index alongside a scan for the broad report. If rescheduling dominates and reads already finish on time, I'd test leaving the extra index out.

## Put the fee in the index

Suppose the report runs all day and fees rarely change. Add the fee after room and start. Now the index **covers** the query, meaning it contains every value needed to answer it.

**Cross out the trips you can skip on the finance report. Then raise each fee from booking 10001 through 11000 by one. Which copies need correcting? How much should the report gain?**

<details>
<summary>Interactive experience · Correct the fees in a second place</summary>

Open the separate covering trial with the original schedule. Switch between the two index definitions and follow one report entry. Mark where the fee comes from, then reveal that search beside the scan from the same database. Keep the report count and sum visible.

In a fresh copy, predict the change in the sum and apply the batch to IDs 10001 through 11000. Inspect bookings 10001 and 10091 before and after, showing a dash for the fee in the narrower index. Mark which of the two belongs in the report. Recalculate the report from the rows. Keep the measured read times with the original schedule. Compare the recorded numbers of changed table and index pages. Give the file-based commit timings their own comparison.

</details>

A separate warm trial compared each index with a scan of its own database. Both returned 90,000 and 9,270,001.

| Index | Broad search | Matched scan | Index pages changed by 1,000 fee edits |
|---|---:|---:|---:|
| Room, start | 20.16 ms | 5.60 ms | 0 |
| Room, start, fee | 4.58 ms | 5.57 ms | 104 |

Reading fees directly from the index reversed the result. The wider index occupied 49 extra pages. After the edits, the report should gain **900** in either design. The batch covers ten hours of 100 rooms each, and 90 rooms per hour count toward the report.

In another trial, using files and timing through commit, the median fee batch took 1.83 ms with the wider index versus 0.68 ms with the narrower one.

**Would you keep the extra column if corrections ran all day and finance ran one report at closing?** Compare the wider index with the best option you had before adding the fee. Finance could already scan in about 5.6 ms. Adding the write times to the in-memory read times would mix experiments. Try the real combination of reports and edits, including concurrent work, before promising a deadline.

## Optional · Does the spelling of the query matter?

Replace `room = 7` with `room BETWEEN 7 AND 7`. Both select only room 7. Would you expect the same ten index visits?

In this run SQLite used the index to find the room, then checked the time on all 1,000 entries for that room. Same ten bookings, a hundred times the visits. The original narrow and broad queries differ in both the shape of the condition and the fraction of the table selected. You can't infer a universal percentage at which to switch to a scan.

---

*Sources.* The cookbook is an analogy. The [SQLite lab](../../../../research/extensions/data.md#query-plans) records the data generator, plans, counters and timings. [Buttondown's production account](../../../../research/investigations/placement.md#hold-the-promise-fixed) describes several changes together, so its improvement can't be attributed to an index alone.

[Data Systems](../README.md) · [Route map](../../month.md#week-2--storing-and-querying-data) · [Full sequence and short route · Snapshots and cache invalidation →](../snapshots-and-cache-fills/lesson.md)
