# Keys and constraints · Which two bookings must collide?

Mira has a confirmation for room A from 10:00 to 11:00. She wants to move to B. The support agent knows her reservation number, R17. A colleague is correcting the end time of R18, tomorrow's booking in A. An import is about to approve R19, today in A from 10:45 to 11:15.

You own the storage design. A receipt means the desk owes a decision. It holds no room. A confirmation grants exclusive use for the booked time. Everyone writes to the same database, including the import. Rooms have permanent identifiers. Times are instants on a common clock, with no changeover time. A booking occupies its start and releases its end, written `[start, end)`.

## Make two decisions

Would you store one editable schedule per room, or give each reservation its own record? Sketch the writes for Mira's move and the colleague's edit. For the first sketch, assume a save replaces the entire stored list unconditionally, with no version or conflict check.

Now freeze the move. With R17 still in A, decide which rule the database should enforce at approval. Would you make reservation numbers unique, make room and start unique together, or check something else? Test your answer against R19 and against a fourth request starting in A at exactly 11:00.

## Follow the writes

With a list per room, opening A gives you its whole schedule in one read. Both agents can start with the same list. Mira's agent removes R17, the colleague changes R18 in the old copy, and the colleague saves last. R17 is back in A. If the move already added it to B, she's now booked twice.

You can make the list safe. Check the proposed schedules for collisions. In one transaction, replace both lists only if their versions still match and advance both versions. If either check fails, discard the proposed replacements and reload the current schedules. Now the second agent must reread and reapply an unrelated edit. Finding R17 by number also requires searching lists or keeping a separate lookup. For a small timetable published as one unit, replacing a version may be exactly the desired operation.

For this desk I'd keep a request record with its history and a separate set of live allocations. Each allocation has a unique reservation number referring to its request, a room and a span. Moving R17 changes its room. Editing R18 touches a different record. Canceling R17 removes its allocation and records the cancellation together. A move into an occupied room must fail with the original allocation intact.

That representation makes edits convenient. It also lets two distinct records claim the same room. R17 and R19 have different numbers **and** different starts. Both uniqueness tests pass.

## Draw the boundary

Two spans are disjoint if one ends at or before the other's start. Reverse both ways of being disjoint and you have the conflict test.

```text
same room
and existing.start < proposed.end
and proposed.start < existing.end
```

When editing, compare the proposed span with every *other* live allocation. Otherwise even shortening R17 to 10:45 would conflict with its old self.

For R19 at 10:45 both comparisons hold. At 11:00 the last one fails. With R17 still in A, the desk must decline R19 for that time or offer an alternative. A receipt leaves that decision outstanding. The 11:00 request fits. Now rewind and leave out the 11:00 request. If the move to B commits before R19 is decided, R19 can get A.

Two callers can both read an empty schedule before either writes. In PostgreSQL, a range exclusion constraint on the live set can enforce the test during the write. With the appropriate operator support, its core is `EXCLUDE USING gist (room WITH =, during WITH &&)`. The two operators mean equal rooms and overlapping spans. Require a room and finite, nonempty, half-open spans with start before end. Apply the same check when moving a booking or restoring a cancellation. A contender may wait for a rival to commit or roll back. Pay for maintaining the constraint's index on changes. Issue confirmations only after commit.

## Try to break it

A team proposes a cheaper rule allowing only one booking per room per day. Try 10:15–10:30, 11:00–12:00 and 10:15–10:30 in B against the original R17. Which errors would a test suite counting only double bookings miss?

The first belongs inside R17 and must fail in A. The second fits exactly after it and the third uses another room. The day rule loses the second sale. If the key uses only the start date, it also admits an overnight booking and a conflicting start just after midnight. Keep a test for a compatible request that must succeed. If the desk now promises a 15-minute cleanup, extend the occupied span through cleanup and repeat the boundary check. The next valid start becomes 11:15.

*Evidence.* This desk and its edits are fictional. [Stripe's account](../../../research/investigations/migration.md#stripe-moving-active-subscriptions-out-of-customer-records) describes a real cost of rewriting an enclosing record. The [schedule comparison](../../../research/extensions/data.md#schedule-ownership) follows the same edits under both designs. The [room rule and PostgreSQL assumptions](../../../research/investigations/conflicts.md#firm-reservations-at-one-authoritative-database) and [independent check of both error types](../../../research/review/effects.md#conflicting-claims) support the tests above.

[Data Systems](README.md) · [Month · day 6](../month.md#week-2--keep-one-database-honest) · [Next · Day 7 · two rooms share an instructor →](transactions-and-isolation.md)
