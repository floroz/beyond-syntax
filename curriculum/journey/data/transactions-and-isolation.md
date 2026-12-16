# Transactions and isolation · How did one instructor get two classes?

The desk now sells taught sessions. Rooms A and B share one instructor. Every taught session requires that instructor throughout its half-open interval. A room constraint already prevents two live bookings of the same room. Keep it in every design.

A mobile request wants A from 14:00 to 15:00. An import wants B from 14:30 to 15:30. Each transaction reads the instructor's schedule, checks the room, writes the allocation and marks the request approved. If any step fails it rolls everything back. Neither customer has heard back yet.

## Be the database

Both transactions read the same empty schedule. The mobile transaction commits first. The import writes a different allocation and a different request. Under snapshot isolation, each transaction reads from a fixed view and these two have no competing writes to the same row. Which step, if any, forces the import to stop?

Before reading on, choose a repair. You can change the stored claims, make one caller wait, or allow the database to cancel work that must be tried again. Specify what the import will read if the mobile transaction **rolls back** instead.

## What went through

Both can commit. Each transaction made all its changes together, including the approval. From 14:30 to 15:00 the instructor owes two classes. This is **write skew**. A decision about a set of rows became false when another transaction changed the set.

Separate the four questions behind ACID.

- **Atomicity.** Can an approval survive without its allocation? In this transaction they succeed or fail together.
- **Consistency.** Which rules must hold after a valid change? Room exclusion covers one. The instructor rule still needs an implementation.
- **Isolation.** Can the combined decisions have happened one at a time? Here the second decision in either order would have found the instructor busy.
- **Durability.** If the desk has already sent a confirmation, what survives a crash? Neither the overlap calculation nor the order of these transactions settles that.

## Three ways to change the ending

**Make the competing claim explicit.** For one named instructor, give each taught allocation a mandatory instructor and enforce the same overlap exclusion on instructor and span as on room and span. This is my first choice here. Every approval now makes a claim the store can compare directly, including imports. A pending rival can hold up the insert. If it rolls back the second can succeed. If it commits, the importer needs another time. Budget for another maintained index.

**Queue at the pool.** Suppose instead two interchangeable instructors cover three rooms and staff are assigned later. An overlap with one class is legal. A second exclusion on the whole pool would refuse too much. Have every writer lock a permanent row representing the staffing pool. In PostgreSQL at Read Committed, issue a **new statement after getting the lock** to read the schedule. Compute whether the proposed session fits, write, then commit before releasing the lock. Include imports and capacity changes. A rollback leaves the waiting caller a free place. Locking only the sessions found by the initial query would lock nothing on an empty day. Even a lock on the right row can leave an earlier fixed snapshot stale.

**Repeat the decision.** Run every participating check and change in a serializable transaction. Successful results must fit some one-at-a-time order. If the database rejects an attempt because it cannot preserve such an order, repeat from the reads. Repeating just the insert carries forward the old conclusion. A fresh attempt can find a real conflict. If time runs out before a decision, leave a receipt pending with an agreed review path. A timeout supplies no evidence that the class is full.

The pool queue also delays next week's classes behind today's slow import. I'd try serializable transactions when that wait matters and compare retries against queue time under the same burst. Track the oldest unfinished request as well as completed decisions. Repeatedly canceling one caller can make the others look fast.

## Check the calculation before trusting the transaction

With two instructors, A runs 09:00–09:30 and B runs 09:30–10:00. Can C run 09:00–10:00? Now extend A by one minute.

C fits the original schedule. Only one existing class runs at any instant. Count the classes active at 09:00, then process changes inside the hour with ends before starts at a tie. After the edit, two are active from 09:30 to 09:31. Adding C needs three. Even perfect isolation will preserve a wrong answer if you count all classes touching the hour instead of peak demand.

## What if the machine stops?

Specify a crash that leaves the database's durable storage intact. Keep an independent list of confirmations received by callers. Crash after acknowledgement, recover the database and check each listed ID for its approval and allocation before accepting new work. Also look for half-written pairs. A committed pair whose reply never arrived is a different case. This test says nothing about losing the storage itself.

*Evidence.* The sessions, the named-instructor adaptation and the crash exercise are constructed. [Transaction alternatives](../../../research/investigations/conflicts.md#when-two-different-rooms-must-compete) and the [review of the waiting reader](../../../research/review/effects.md#conflicting-claims) explain the assumptions. No timing winner is assumed.

[Data Systems](README.md) · [Next, count the approved bookings →](joins-and-counts.md) · [Month · day 7](../month.md#week-2--keep-one-database-honest)
