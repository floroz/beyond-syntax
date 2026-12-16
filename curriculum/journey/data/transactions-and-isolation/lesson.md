# Transactions and isolation

Two teams test their phones on different workbenches. To measure battery life, each bench needs a cable to the lab's only power meter. You can plug in one phone at a time.

You're about to run a second copy of the lab scheduler so a slow batch of tests won't keep everyone else waiting. Both copies will use the same database.

In this lab, a green light means the test has a bench **and** the meter for the entire run. A submitted test can wait in a queue without tying up either. Will the two copies agree on who gets the cable?

## Run the two checks yourself

The database already prevents overlapping runs on the same bench. To approve a test, the scheduler also looks up every run that needs the meter during the proposed time. If the meter is free, the scheduler adds the run and marks the submission approved.

The run and the approval belong together. Each scheduler puts the availability check and both changes in one **transaction**. A commit makes both changes final and a rollback undoes both. A green light goes out only after commit.

Friday's calendar is empty. Two requests come in.

| Submission | Bench | Needs the meter |
|---|---|---|
| 81 | Beside the door | 14:00–15:00 |
| 92 | By the sink | 14:30–15:30 |

Each copy sees the runs committed by the time of its first check. That view, called a **snapshot**, stays fixed for the transaction. If both try to change the same existing row, one has to give way. The database has no separate rule for the meter yet.

**Let both copies check before either commits. Write down what each sees and which rows it changes. Can you reproduce the finished calendar by running one request from start to finish, then the other? Try both orders.**

<details>
<summary>Interactive experience · Schedule two benches on one cable</summary>

Set two blank bench calendars beside a single meter socket. Choose which scheduler checks first, then whether to finish its work or switch desks. Each check pins a copy of the committed runs visible to that desk. Base the approval on that copy alone. Show the proposed run and approval together in pencil until commit makes them final or rollback removes both.

Align the completed calendars on a common clock. Select any minute to see the IDs promised the cable. Each claim ends the instant its run ends. Save that result beside two fresh trials in which one desk finishes before the other starts. A busy meter leaves the submission pending. Compare the sets of green lights. The browser tracks only these requests, their fixed views and the stated rules for conflicting changes.

</details>

Both early checks see an empty calendar. The first copy inserts run 81 and updates submission 81. The other inserts run 92 and updates submission 92. No row appears on both lists of changes, so both can commit. From **14:30 to 15:00** someone will be standing at a bench holding a loose cable.

Finish 81 first and the next check finds the meter busy. Finish 92 first and the same thing happens to 81. Neither order can explain two green lights.

This pattern is called **write skew**. Each decision makes sense in the view that produced it. The decisions change different rows and together break a rule. The fixed views and protection against competing writes to the same row are features of **snapshot isolation**.

## A repair you can test

Put the meter ID on every run that needs one. Have the database reject overlapping spans for the same meter, just as it does for the same bench. This kind of rule is called an **exclusion constraint**.

**Leave 81's run written but uncommitted. Let 92 try to add its run. What should happen to 92 if you commit 81? What if you roll it back?**

<details>
<summary>Interactive experience · Hold the cable while 81 decides</summary>

Replay the two early checks with the meter rule enabled. Pause on the second insert. Show 92's original view next to the database's check for a competing claim, including the unresolved span for 81. Keep each light off until its own request commits.

Choose how 81 finishes, then advance 92 through the check and its own outcome. Rewind to the pending insert and take the other branch. Model a database that waits here, with no other arrivals or timeouts. Keep the bench rule in both branches.

</details>

Run 92 can wait for 81. Commit 81 and 92 needs another time. Roll back 81 and, with no other changes, 92 can go ahead. A scheduler that gives up forever at the first hint of competition fails that second test.

I'd use this rule for one meter. There's an extra index to maintain, a lookup structure that helps the database find competing runs. In return, the rule also covers runs added by a bulk import.

## Two more ways to protect the meter

Suppose you can't add the overlap rule for the meter. Keep the bench rule and try the same two endings with each of these alternatives.

**Make the schedulers take turns.** What could both copies lock on an empty Friday? A search for competing runs would find nothing. Keep a permanent database row for the meter. Before checking availability, each scheduler takes an exclusive lock on that row. Everyone else who needs the lock waits until the holder commits or rolls back. Imports and changes to capacity must follow the same rule.

Try the lock with the fixed views from Friday. While 81 holds the lock, 92 takes its snapshot and waits. Now 81 commits and 92 gets the lock. **Does run 81 appear in 92's snapshot? Would 92 turn the light green?** Try again with a fresh view taken after the wait.

The lock made 92 wait. Its old view still shows an empty calendar, so both lights can go green. In PostgreSQL at the Read Committed isolation level, issue a **new query after acquiring the lock** to check the runs. If 81 committed, 92 sees it and must find another time. If 81 rolled back, 92 sees a free meter. The queue is simple, though a long Friday import can delay a check for next Tuesday.

**Let the database reject an unsafe order.** Use serializable transactions for every participating check and change. Successful decisions must have an explanation in which they ran one at a time. Either attempt might be canceled to preserve that guarantee. Repeat the whole canceled decision, starting with the reads. Retrying just the write would reuse the old answer. If 81 committed, a fresh check for 92 finds it busy. If 81 rolled back, 92 can go ahead.

## The lab buys a second meter

The meters are interchangeable. Technicians now want to pick one up when a run starts, leaving the choice open until then. Three benches share the pair.

The first bench needs a meter from 09:00 to 09:30 and the second from 09:30 to 10:00. A run releases its meter the instant it ends. **Can the third bench run a test from 09:00 to 10:00? What if the first test ends at 09:31?**

<details>
<summary>Interactive experience · Hand over a meter at half past nine</summary>

Start a new morning with two meter slots and the first two runs. Place the proposed hour below them. Step between times when demand changes, listing the active bench IDs beside the slots. At a shared boundary, release ending runs before admitting arrivals. Show the proposed peak and the exact spans above capacity, even when the booking would be refused.

Shift the first run's end between 09:30 and 09:31 and inspect that minute again. Compute demand from these three intervals alone, with instant handovers and no assignments fixed in advance.

</details>

Originally, yes. Give one meter to the third bench for the hour. The first bench can hand the other meter to the second at 09:30. After the edit, all three would need power measurements from 09:30 to 09:31.

Count the tests already running at 09:00, including ones that start then. From there, process changes strictly after 09:00 and before 10:00. At a tie, process endings first. Counting the 09:00 start twice would turn away a test that fits.

Forbidding any overlap across the pair would waste the second meter. Lock one permanent row for the pair and check peak demand afresh, or run the entire calculation and change in a serializable transaction. Keep protecting each bench in both designs.

I'd try the lock first for a quiet lab. If unrelated tests wait too long, compare the cost of retries under the same burst. Track the oldest unfinished submission. Fast approvals can hide one test that keeps losing. If repeated attempts definitely rolled back and time runs out, leave it pending for review. If the connection died during commit, first look up the outcome by submission ID in the database that accepted it.

## Optional · What would a crash tell you?

Database manuals often group four questions under **ACID**.

| Property | Question for the lab |
|---|---|
| Atomicity | Can an approval survive without its run? |
| Consistency | Which rules must every completed change preserve, including meter capacity? |
| Isolation | Which effects of other transactions can a scheduler see while deciding? |
| Durability | Which completed approvals survive the failures we expect? |

To test the last one, keep an independent list of green lights received. Suspend edits and cancellations. Stop the database abruptly after it acknowledges commits, leaving its durable storage intact. On recovery, before admitting new work, look for both parts of every acknowledged approval and for any half-written pairs. A complete run whose reply never arrived is a separate outcome. Losing the storage itself would need a different test.

---

*Sources.* The lab and crash exercise are hypothetical. [Competing transactions](../../../../research/investigations/conflicts.md#when-two-different-rooms-must-compete) and [the waiting reader and capacity calculation](../../../../research/review/effects.md#conflicting-claims) examine the same decisions with shared staff. The comparison gives no measured winner for waiting versus retrying.

[Data Systems](../README.md) · [Route map](../../month.md#week-2--storing-and-querying-data) · [Full sequence and short route · Joins, grouping and counts →](../joins-and-counts/lesson.md)
