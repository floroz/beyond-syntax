# Cross-shard transactions

Two film crews need the same actor on Friday. Cedar wants a scene from 16:00 to 17:30. Dock wants a voice recording from 17:20 to 17:45. Both stages are free. The actor can do either job, and the crews need an answer before they book their sound engineers.

A single scheduling database can make the crews take turns. Check the stage and the actor's diary together, then put the shoot on both calendars or neither. Once a crew gets a yes, both are theirs for the booked time.

Your team wants to give each studio its own piece of the database. Cedar and Dock could then write at the same time. **Give both studios a perfectly current copy of the actor's empty diary. Can they still promise the actor to both crews?**

Let both read before either writes. Each finds a free stage and a free actor. Each can now add a different shoot to its own records. For ten minutes the actor owes both crews a performance.

## Can we keep those two studios together?

The company has tuned its queries, moved unrelated tables and sent suitable reports to read-only copies. That still leaves 148 units of storage work in the busiest minute. A database server accepting writes can safely handle 100 with recovery protection in place.

A **shard** holds part of the data. You have two servers, each responsible for writes to one shard. Each studio has to stay whole. A company report costs an extra 12 units on **each** writer during the peak. Treat the work as additive for now.

| Studio | Cedar | Dock | Hill | Mill |
|---|---:|---:|---:|---:|
| Work in the same peak minute | 58 | 46 | 26 | 18 |

Only Cedar and Dock share an actor. Everyone works on the same lot. Assume no travel time, so one scene can start at the exact moment another ends.

**Which studios would you put on each writer?** Try to keep the actor's diary local to both crews. If you have to split them, leave as much spare room as possible on the busier machine.

Cedar and Dock together need at least `58 + 46 + 12 = 116`. Even a third identical writer couldn't fit that pair on one machine. Two splits fit the initial budget.

| First writer | Work | Second writer | Work |
|---|---:|---|---:|
| Cedar + Hill | 96 | Dock + Mill | 76 |
| Cedar + Mill | 88 | Dock + Hill | 84 |

I'd test the second split first. It leaves 12 units free on the busier writer. We still have to pay for a way to share the actor.

## One diary, two writes

Keep the actor's diary on Cedar's writer. Dock needs to claim the actor there and its stage locally. **Which claim would you save first if the connection could drop between writes?**

Save the actor first and a broken connection can tie up 25 minutes in the diary while the stage remains free. Reverse the writes and the crew can get a stage with nobody to record.

Temporary holds that expire might suit a company willing to leave a shoot provisional. These crews need one binding answer. I'd test a database that can run a transaction across both shards, with two guarantees.

**Atomic commitment** gives both writers the same outcome. Either both claims stick or neither does.

**Serializable execution** makes the result fit some one-at-a-time order. Every crew has to check all overlapping active claims on both the actor and the stage inside the transaction that adds the shoot. Otherwise even two perfectly atomic transactions could both read “free” and add separate rows.

Run Cedar first. Dock finds the actor busy at 17:20. Run Dock first and Cedar loses instead, even though the actor is free at Cedar's start time. Move the recording to 17:30–17:55 and both can succeed.

If the database definitely aborts an attempt because of a retryable conflict, repeat the checks as well as the writes. If the answer went missing, look up the decision saved with the original request ID before trying again.

## Optional · Ten minutes of silence

One way to get a common outcome is **two-phase commit**. First a coordinator asks both writers to prepare. Each writer that agrees saves its promise durably and holds the resources it needs. Then the coordinator records one decision and distributes it. Committing requires both promises.

Dock has promised. Now it hears nothing. Consider two possible evenings.

- Cedar never prepared. The coordinator recorded an abort.
- Cedar prepared. The coordinator recorded a commit and told only Cedar before the connection failed.

**What could Dock safely decide after ten minutes of silence?**

A local commit would split the first decision. A local abort would split the second. Dock has to recover the coordinator's decision. Until then, it may hold locks that other crews need. Keep the request open and wait for verified success before confirming the shoot. This protocol alone gives no upper bound on the wait.

## Optional · Will the split last a season?

Start with 88 and 84. Suppose moving the diary and coordinating shoots add 13 units to Cedar's writer. It reaches **101**. The other writer's 16 spare units can't help. Measure those costs and time a stalled transaction against the crews' deadline before accepting the split.

During the stall, try a Mill shoot. It needs nothing from Dock, but it can still queue if every shared worker is waiting for Dock. Reserve some workers for independent jobs and try again. A company report that can't reach Dock has to wait or say which figures are missing.

Next season Cedar grows to 72. Its smallest possible partner brings the total to `72 + 18 + 12 = 102`. Put Cedar alone and the other three need `46 + 26 + 18 + 12 = 102`. No two-writer split fits. A third writer could take Mill, leaving loads of 84, 84 and 30 before coordination, if the move finishes in time. Once Cedar exceeds 88, even a writer of its own runs out of room with the report.

If the studios hire separate casts, the original split can use local transactions. If a larger single writer can handle the full peak through the next review and pass a recovery rehearsal, price that option too. It lets the crews keep taking turns in one database.

---

*Sources.* The studios are fictional. The [placement and overlap checks](../../../research/extensions/review/distributed.md#independent-checks) used invented costs and hour-long classes. The shoots here use different durations. The [two-phase commit example](../../../research/extensions/distributed.md#when-two-writers-must-agree) explains why agreement and serial execution matter separately. The [placement investigation](../../../research/investigations/placement.md#can-the-proposed-owners-carry-it) covers load and [shared workers](../../../research/investigations/placement.md#isolation-can-justify-a-split-on-an-idle-fleet). The figures give no measured transaction times.

[Distributed Systems](README.md) · [Full sequence · Service levels and monitoring →](../reliability/service-levels.md)
