# Joins and counts · Did we really sell three hours in two?

The desk needs one line per room for a drop-in event from 10:00 to noon. Show active bookings, booked minutes and guest registrations. Include empty rooms. A guest may register for two events. A booking with no guests still occupies its room. These sessions need no instructor.

For this first report every booking is entirely inside the window. Times below are minutes since midnight, so 600 is 10:00. Rooms A, B and C are all open.

| Booking | Room | Span | Status | Registered guests |
|---|---|---|---|---|
| r1 | A | [600, 660) | active | g1, g2 |
| r2 | A | [660, 720) | active | none |
| r3 | B | [630, 690) | active | g1 |
| r4 | C | [600, 660) | cancelled | none |

## Close the books by hand

Write all three report lines from the desk's ledger. Keep those numbers aside. Now choose your starting table and decide what one row will represent when you sum the minutes.

A **join** pairs a row with every matching row on the other side. A **left join** also keeps an unmatched left row once with missing values on the right. A colleague proposes left joining rooms to active reservations and then to registrations. They plan to count reservation IDs, sum lengths and count guest IDs. Would you ship it?

## Inspect the rows before the sum

Follow just A. How many times does the first booking appear?

| Room | Booking | Length | Guest |
|---|---|---:|---|
| A | r1 | 60 | g1 |
| A | r1 | 60 | g2 |
| A | r2 | 60 | — |

Counting present booking IDs gives three and adding the lengths gives 180. The registration count of two is correct. The desk's ledger has two bookings occupying 120 minutes. Counting distinct booking IDs fixes one column. Summing distinct lengths gives **60** because both bookings happen to last an hour.

An inner join to guests drops r2. It happens to leave two rows totaling 120 minutes in A, both copies of r1. Add a third guest to r1 and the inner join now reports 180 minutes. A plausible total can come from the wrong bookings.

## Give each booking one place in the sum

First reduce registrations to one count per reservation. A registration is one unique booking–guest pair. Room and reservation IDs are unique in their own tables. Here is the input to the final sums after grouping the guest list and matching it back to the bookings. A dash means no match.

| Room | Booking | Minutes | Guest count |
|---|---|---:|---:|
| A | r1 | 60 | 2 |
| A | r2 | 60 | — |
| B | r3 | 60 | 1 |
| C | — | — | — |

The SQL below uses only the original ledger. `WITH guests` names the grouped list. The last `GROUP BY` collects the rows above by room. Before using a full booking history, also restrict the dates and clip the minutes as in the [windowed query](../../../research/extensions/data.md#occupancy-totals).

```sql
WITH guests AS (
  SELECT reservation_id, COUNT(*) AS n
  FROM registration
  GROUP BY reservation_id
)
SELECT room.id,
       COUNT(r.id) AS bookings,
       COALESCE(SUM(r.end_min - r.start_min), 0) AS minutes,
       COALESCE(SUM(guests.n), 0) AS registrations
FROM room
LEFT JOIN reservation AS r
  ON r.room_id = room.id AND r.status = 'active'
LEFT JOIN guests ON guests.reservation_id = r.id
GROUP BY room.id
ORDER BY room.id;
```

The first join retains C even though its only candidate is canceled. Moving the status condition into a final `WHERE` would discard C. Its row has no booking ID, so `COUNT(r.id)` gives zero where `COUNT(*)` would give one. A sum without any present values returns null. `COALESCE` supplies the requested zero.

| Room | Bookings | Minutes | Registrations |
|---|---:|---:|---:|
| A | 2 | 120 | 2 |
| B | 1 | 60 | 1 |
| C | 0 | 0 | 0 |

Compare every room and column with your ledger, including the number of times each room appears. For a sign-in roster the repeated r1 rows are exactly what you need. Grouping would erase the guests’ identities. Grouping all registrations also takes work. If the desk drops the guest column, remove that join entirely. If it asks only about a small selection of bookings, try counting registrations for that selection and compare results and work.

## Change the question

The fire marshal asks for unique registered people across the event. Can you add the last column? Then the desk asks how many minutes of A were occupied from 10:15 to 11:15.

There are three registrations and two people. Deduplicate guest IDs across the selected bookings, since g1 appears in two rooms. For the shorter window, count only the intersection of each active span with `[615, 675)`. Booking r1 contributes 45 and r2 contributes 15. Counting whole bookings would double the hour. Keep this new expected answer separate from the original report.

*Evidence.* This fictional ledger comes from a [worked SQL comparison](../../../research/extensions/data.md#occupancy-totals). The [result-check examples](../../../research/knowledge/evidence.md#what-a-passing-comparison-missed) motivate comparing missing and repeated rows as well as totals.

[Data Systems](README.md) · [Month · day 8](../month.md#week-2--keep-one-database-honest) · [Next · Day 9 · compare the cost of the same answer →](indexes-and-query-plans.md)
