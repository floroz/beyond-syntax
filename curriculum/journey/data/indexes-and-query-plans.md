# Indexes and query plans

You have a lemon to use up. At the back of a cookbook, under *lemon*, you find six page numbers. You turn to each recipe to see how long it takes.

Now imagine doing that for *salt*. Almost every recipe uses it. You could save yourself a lot of flipping by reading the cooking times straight through the book.

One small change might win you back to the index. What if it listed the cooking time beside every page number? And what would the editor have to remember whenever a recipe changed?

An ordered database **index** works much like the list at the back. It stores values in a useful order along with a way to find the original rows. The database chooses how to get your answer. Its set of instructions is the **query plan**.

## The lab · Two questions about the same table

The front desk wants to check a single room's fees. Finance wants a report for most of the building. Would you use the same plan for both?

This is a measured SQLite experiment on a synthetic schedule. The table, called `booking`, contains 100,000 rows. Each row has a room number, a start and end in minutes, and a fee. There are 100 rooms. Every room has 1,000 half-hour bookings, one starting each hour from minute zero. The rows went in one hour at a time, in room order from 1 to 100. Fees cycle from 100 through 106 in that order.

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

**How many fees must each query collect?** For each, choose between reading the table straight through, called a scan, and searching an index ordered by room and then start time. The index has no fees. Every match requires a trip back to the table.

Room 7 contributes ten starts, from 30,000 through 30,540 in steps of 60. The broad query takes 90 × 1,000 = 90,000 rows. The fee sequence gives sums of **1,028** and **9,270,001** respectively. Check those pairs after every change. Even matching sums can hide a swapped row, so for the narrow query I'd check the ten starts too.

## Give the planner a choice

The experiment also tried a deliberately awkward version of each query. It added zero to every filtered column, writing `room + 0 = 7` and `start_min + 0 >= 30000`, for example. All the values and comparisons here are integers, so the answers stay the same.

Without the index both forms scanned the table. With the index installed, SQLite still scanned for the additions. For the plain columns it chose the index for **both queries**. To see how well it chose, the experiment also forced a scan of the plain columns with `NOT INDEXED`.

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

Removing the arithmetic helped even when SQLite still read the entire table. For the narrow search, SQLite could jump straight to room 7 at minute 30,000 and stop before 30,600. Ten index visits, ten fees fetched from the table.

Look at the broad search. SQLite expected 1,408 rows and got 90,000. It went through the index in room order, fetching fees from a table arranged by hour. A **page** is a block of database contents. Each time SQLite finds a requested page already in its cache, that's a hit. Returning to the same page a hundred times can add a hundred hits. Those repeated lookups help explain why a scan could win. The counters can't tell us which part took the most time or how often a physical disk was read.

## Who pays for the index?

The table occupied 465 pages. The extra index took 325 more at 4,096 bytes each, about 1.27 MiB. In separate tests, shifting 1,000 consecutive bookings one minute later changed five table pages plus 105 index pages. Without the index only the five table pages changed.

Changing just the fees touched five table pages either way. The index has no fees to update. These counts compare page contents before and after the edit. The amount written to disk can differ.

For frequent short lookups I'd try the room-and-start index alongside a scan for the broad report. If rescheduling dominates and reads already finish on time, I'd test leaving the extra index out.

## Optional · Put the cooking time in the index

Suppose the report runs all day and fees rarely change. Add the fee after room and start. Now the index **covers** the query, meaning it contains every value needed to answer it. Predict what happens to the broad search and to a fee correction.

A separate warm trial compared each index with a scan of its own database. Both returned 90,000 and 9,270,001.

| Index | Broad search | Matched scan | Index pages changed by 1,000 fee edits |
|---|---:|---:|---:|
| Room, start | 20.16 ms | 5.60 ms | 0 |
| Room, start, fee | 4.58 ms | 5.57 ms | 104 |

Reading fees directly from the index reversed the result. The wider index occupied 49 extra pages. In another trial, using files and timing through commit, the median fee batch took 1.83 ms with the wider index versus 0.68 ms with the narrower one. Adding those write times to the in-memory read times would mix experiments. Try the real combination of reports and edits, including concurrent work, before promising a deadline.

## Optional · Does the spelling of the query matter?

Replace `room = 7` with `room BETWEEN 7 AND 7`. Both select only room 7. Would you expect the same ten index visits?

In this run SQLite used the index to find the room, then checked the time on all 1,000 entries for that room. Same ten bookings, a hundred times the visits. The original narrow and broad queries differ in both the shape of the condition and the fraction of the table selected. You can't infer a universal percentage at which to switch to a scan.

---

*Sources.* The cookbook is an analogy. The [SQLite lab](../../../research/extensions/data.md#query-plans) records the data generator, plans, counters and timings. [Buttondown's production account](../../../research/investigations/placement.md#hold-the-promise-fixed) describes several changes together, so its improvement can't be attributed to an index alone.

[Data Systems](README.md) · [Route map](../month.md#week-2--storing-and-querying-data) · [Full sequence and short route · Snapshots and cache invalidation →](snapshots-and-cache-fills.md)
