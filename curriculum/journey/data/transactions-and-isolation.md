# Transactions and isolation

Two teams test their phones on different workbenches. To measure battery life, each bench needs a cable to the lab's only power meter. You can plug in one phone at a time.

You're about to run a second copy of the lab scheduler so a slow batch of tests won't keep everyone else waiting. Both copies will use the same database.

In this lab, a green light means the test has a bench **and** the meter for the entire run. A submitted test can wait in a queue without tying up either. Will the two copies agree on who gets the cable?

## Run the two checks yourself

The database already prevents overlapping runs on the same bench. To approve a test, the scheduler also looks up every run that needs the meter during the proposed time. If the meter is free, the scheduler adds the run and marks the submission approved.

The run and the approval belong together. Each scheduler puts the availability check and both changes in one **transaction**. A commit makes both changes final and a rollback undoes both. A green light goes out only after commit.

Here's what the scheduler does when two copies run at once. Each reads a fixed view of the database from its first check. If both try to change the same existing row, one has to give way. There is no separate database rule for the meter yet.

| Step | Bench beside the door | Bench by the sink |
|---|---|---|
| 1 | Checks 14:00–15:00. Meter free. | |
| 2 | | Checks 14:30–15:30. Meter free. |
| 3 | Adds run 81 and approves submission 81. Commits. | |
| 4 | | Adds run 92 and approves submission 92. Tries to commit. |

**Which row would force the second copy to stop?** Then try the checks one at a time, letting the first finish before the second starts.

The two copies wrote different runs and different approvals. Under the rules above, both can commit. For half an hour someone will be standing at a bench holding a loose cable.

Run them one at a time, in either order, and the second check sees a busy meter. The fixed views gave each copy a sound reason to approve its own test. Together the approvals break the rule. This pattern is called **write skew**. The rule that gave each transaction a fixed view and prevented competing changes to the same row is called **snapshot isolation**.

## A repair you can test

I'd put the meter ID on every run that needs one. Have the database reject overlapping spans for the same meter, just as it does for the same bench. That adds an index to maintain, a lookup structure that helps the database find competing runs. It also covers runs added by a bulk import.

Try both endings. If run 81 is still undecided, 92 may wait. Commit 81 and 92 needs another time. Roll back 81 instead and, with no other changes, 92 should get the meter. A scheduler that gives up forever at the first hint of competition fails that second test.

## Two more ways to protect the meter

Suppose you can't add the overlap rule for the meter. Keep the bench rule and try the same two endings with each of these alternatives.

**Make the schedulers take turns.** What could both copies lock on an empty Friday? A search for competing runs would find nothing. Keep a permanent database row for the meter. Before checking availability, each scheduler takes an exclusive lock on that row. Everyone else who needs the lock waits until the holder commits or rolls back. Imports and changes to capacity must follow the same rule.

In PostgreSQL at the Read Committed isolation level, issue a **new query after acquiring the lock** to check the runs. If 81 committed, 92 sees it and must find another time. If 81 rolled back, 92 sees a free meter. A fixed view of the data, or snapshot, taken before the wait can still hide a committed run after the lock is yours. The queue is simple, though a long Friday import can delay a check for next Tuesday.

**Let the database reject an unsafe order.** Use serializable transactions for every participating check and change. Successful decisions must have an explanation in which they ran one at a time. If the database cancels an attempt to preserve that guarantee, repeat the whole decision, starting with the reads. Retrying just the write would reuse the old answer. If 81 committed first, a fresh check for 92 finds it busy. If 81 rolled back, 92 can go ahead.

## The lab buys a second meter

The meters are interchangeable. Technicians now want to pick one up when a run starts, leaving the choice open until then. Three benches share the pair.

The first bench needs a meter from 09:00 to 09:30 and the second from 09:30 to 10:00. A run releases its meter the instant it ends. **Can the third bench run a test from 09:00 to 10:00? What if the first test ends at 09:31?**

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

*Sources.* The lab and crash exercise are hypothetical. [Competing transactions](../../../research/investigations/conflicts.md#when-two-different-rooms-must-compete) and [the waiting reader and capacity calculation](../../../research/review/effects.md#conflicting-claims) examine the same decisions with shared staff. The comparison gives no measured winner for waiting versus retrying.

[Data Systems](README.md) · [Route map](../month.md#week-2--storing-and-querying-data) · [Full sequence and short route · Joins, grouping and counts →](joins-and-counts.md)
