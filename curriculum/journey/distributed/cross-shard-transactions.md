# Cross-shard transactions · Can two venues promise the same instructor?

The desk's booking table has outgrown one writer. The team has already moved unrelated tables, tuned the expensive queries and sent eligible reports to replicas. In the busiest minute, bookings alone still need 148 units of storage work. A writer can safely handle 100 with recovery protection in place.

A **shard** owns part of the data and accepts writes for that part. Two writers are available. Each venue stays whole. A company report needs a fixed 12 additional units on **each** writer during the peak. Treat the invented costs as additive for this first pass.

| Venue | North | West | South | East |
|---|---:|---:|---:|---:|
| Peak booking work | 58 | 46 | 26 | 18 |

North and West share their only instructor, Sam. A class at either venue needs exclusive use of a room and Sam for the same interval. Assume back-to-back classes need no travel time. South and East have their own instructors.

**Draw a map.** Can you keep every decision local and both writers under 100? If you split North and West, try approving a North class from 10:00 to 11:00 and a West class from 10:30 to 11:30 at the same time.

## A map that fits the machines

North and East cost `58 + 18 + 12 = 88`. West and South cost `46 + 26 + 12 = 84`. Another feasible split, North with South, reaches 96 on one writer and 76 on the other. I’d start with 88 and 84 for the extra room on the busiest writer. Keeping Sam’s venues together would cost at least `58 + 46 + 12 = 116`. A third identical writer cannot make that pair fit on one.

Now give each writer a fresh copy of Sam's empty calendar. Each checks a different room, reads “free” and commits. Even if the copies were perfectly current at both reads, Sam is due in two places at 10:30. Reconciling after lunch forces the desk to break a confirmation.

## Stall West halfway through

Try putting Sam's master calendar on North. West asks North to reserve Sam, then books the room locally. Cut the link after North commits. A free room in West can now coexist with an unavailable instructor. Reverse the order and you can sell a room without its instructor. Releasing a partial claim later can be reasonable for an explicitly temporary hold. Here the desk requires a single binding outcome for both records.

I'd test a store that supports a **serializable transaction across shards**. Every approval checks the room and Sam's overlapping claims and writes both reservations in that transaction. Atomic commitment gives the participants a common outcome. Serializable execution requires the result to match some one-at-a-time order. Whichever class comes second must encounter the first. On a retryable conflict, repeat the checks. An adjacent class starting exactly at 11:00 can follow the North class.

Consider **two-phase commit**. Each writer can promise it is ready, recording that promise durably and holding the necessary resources. A coordinator needs every promise to commit. It records one decision and distributes it. Lose the reply to West after it promises. North might already have committed, or the coordinator might have aborted before hearing from North. West sees the same silence in both cases. Guessing either answer can split the booking. Until the outcome is known, keep West's request unresolved and recover the same decision. Issue a confirmation only after verified success.

Remeasure both writers after moving Sam’s work. If the move and coordination add 13 units to North’s writer, it reaches 101 and fails despite 16 spare units on the other writer. Time the extra exchanges and blocked requests against the desk’s deadline before approving this map.

## Who can still work?

During the stall, try an East booking. Its records are independent of West, but if requests waiting on West occupy every shared worker, East still queues. Reserve capacity for independent work and repeat the test. If West’s data is unreachable, wait for it before calling the company report complete. A partial report must disclose the gap.

Next season North grows to 72. Even pairing North with the smallest venue costs 102. Put North alone and the other three cost `46 + 26 + 18 + 12 = 102`. No two-writer map fits. A third writer could take East, provided the move finishes in time. When North alone exceeds 88, even a dedicated writer with the report fails.

If the venues permanently assign separate instructors, local transactions on the original map become attractive. If a larger protected writer can carry the full booking table through the next review and recovery rehearsal, compare that cost before taking on cross-shard failures. Until the peak and interrupted transaction both pass, this is a proposal to test.

*Evidence.* These venues and units are fictional. The [two-phase commit example](../../../research/extensions/distributed.md#when-two-writers-must-agree) separates a common decision from protection against concurrent approvals. The [placement investigation](../../../research/investigations/placement.md#can-the-proposed-owners-carry-it) covers work per writer and coordinated commits. The [staffing comparison](../../../research/investigations/conflicts.md#when-two-different-rooms-must-compete) and [isolation example](../../../research/investigations/placement.md#isolation-can-justify-a-split-on-an-idle-fleet) explain why the capacity calculation is insufficient.

[Distributed Systems](README.md) · [Next, which paths can stay open? →](../reliability/README.md)
