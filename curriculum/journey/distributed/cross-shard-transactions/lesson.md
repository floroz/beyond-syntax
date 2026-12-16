# Cross-shard transactions

Two film crews need the same actor on Friday. Cedar wants a scene from 16:00 to 17:30. Dock wants a voice recording from 17:20 to 17:45. Both stages are free. The actor can do either job, and the crews need an answer before they book their sound engineers.

A single scheduling database can make the crews take turns. Check the stage and the actor's diary together, then put the shoot on both calendars or neither. Once a crew gets a yes, both are theirs for the booked time.

Your team wants to give each studio its own piece of the database. Cedar and Dock could then write at the same time. Give both studios a perfectly current view of the actor's empty diary. Let each save a shoot locally on the strength of its checks.

**Have both crews check availability before either promises a shoot. Then issue the two confirmations.** Draw the stage bookings above a single row for the actor. Where do the bookings overlap? Which check, if any, returned stale information?

<details>
<summary>Interactive experience · Put both call sheets on Friday's calendar</summary>

Align the two stages and the actor's diary on a common time axis. Give each crew *Check stage and actor* and *Confirm from this check*. Pin what each crew saw at check time. Let both save independently, then bring their actor claims together on the shared row. Label the intersection with its endpoints and duration. Keep the original observations beside the resulting promises.

Rewind the local calendars and finish one shoot's booking before the other crew checks. Let the second check see the first claim immediately. This run isolates the gap between a check and a write, with no delay in copying the diary.

</details>

Both checks were accurate when taken. The stages are different and the actor was free. But from 17:20 to 17:30 the actor now owes both crews a performance. Ten minutes of double booking came from letting each crew make a promise after the other had checked.

## Can we keep those two studios together?

The company has tuned its queries, moved unrelated tables and sent suitable reports to read-only copies. That still leaves 148 units of storage work in the busiest minute. A database server accepting writes can safely handle 100 with recovery protection in place.

A **shard** holds part of the data. You have two servers, each responsible for writes to one shard. Each studio has to stay whole. A company report costs an extra 12 units on **each** writer during the peak. Treat the work as additive for now.

| Studio | Cedar | Dock | Hill | Mill |
|---|---:|---:|---:|---:|
| Work in the same peak minute | 58 | 46 | 26 | 18 |

Only Cedar and Dock share an actor. Everyone works on the same lot. Assume no travel time, so one scene can start at the exact moment another ends.

**Which studios would you put on each writer?** Try to keep the actor's diary local to both crews. If you have to split them, leave as much spare room as possible on the busier machine. How much extra work could Cedar's writer take on for the shared diary before you have to change the plan?

<details>
<summary>Interactive experience · How much can the shared diary cost?</summary>

Start two 100-unit bars with the report's 12 units already on each. Assign whole studios by name. Recalculate both loads and spare capacities after every move. Draw the shared actor's route between Cedar and Dock whenever their writers differ. Let the reader keep one placement visible while testing another.

Once both writers are within capacity, ask the reader to mark the largest diary cost they think will fit. Add the extra work to Cedar's writer one unit at a time. Pin the last affordable cost beside the first overload, with Dock's spare capacity visible in both. Let the reader move a studio and test the same cost again. The browser sums fictional peak loads. The actual cost of sharing the diary still needs measuring.

</details>

Cedar and Dock alone need `58 + 46 + 12 = 116`. Even a third identical writer couldn't fit that pair on one machine. Put Cedar with Hill and the loads are 96 and 76. Swap Hill for Mill and they become **88 and 84**.

I'd test Cedar with Mill first. That leaves 12 units free on the busier machine. If sharing the diary adds 13 units there, it reaches **101**. The other writer's 16 spare units can't help. Measure the extra work and time a stalled transaction against the crews' deadline before accepting the split.

## One diary, two writes

Keep the diary on Cedar's writer. Dock must claim the actor there and its own stage locally. A provisional hold that expires might work elsewhere. These crews need one binding answer.

**Pick which claim Dock should save first. Break the link before the second save.** If the writers instead agree to save both claims or neither, can the two crews still double-book the actor? Try giving both crews a view of the free diary before they add distinct bookings.

<details>
<summary>Interactive experience · Lose the link halfway through a booking</summary>

Reset to free calendars on separate writers. Choose *Save Dock's stage* or *Save the actor* and cut the connection. Keep the surviving reservation visible beside the missing one. Replay with both claims held pending a shared decision. Keep the crew waiting while the link is down. Reconnect and deliver either a commit that confirms both claims or an abort that releases both.

Start each comparison with empty calendars. Give both crews all-or-nothing writes. Let them both check free and insert separate complete bookings. Overlay their actor claims. Next let the crews take turns. Each transaction checks every overlapping claim on the stage and actor before saving both reservations. Choose Dock or Cedar to go first. Display the interval that blocks the other crew, then rerun both orders with Dock at 17:30–17:55. The local model allows back-to-back bookings with zero travel time.

</details>

Save the actor first and the link failure can tie up 25 minutes in the diary while the stage remains free. Reverse the writes and the crew gets a stage with nobody to record.

**Atomic commitment** gives both writers the same outcome. Either both claims stick or neither does. If the outcome is still in doubt, keep the booking open. This prevents a final half-booking. It still allows two complete bookings to overlap if both crews check free and write separate rows.

**Serializable execution** makes the result fit some one-at-a-time order. Each crew must check *all overlapping active claims* for both the actor and the stage inside the transaction that adds the shoot. I'd test a database offering both guarantees across these shards.

Let Dock go first. Cedar loses even though the actor is free at Cedar's start time. Its last ten minutes run into Dock's recording. Run Cedar first and Dock loses instead. Move Dock to 17:30–17:55 and either order works.

If the database definitely aborts an attempt because of a retryable conflict, repeat the checks as well as the writes. If the answer went missing, look up the decision saved with the original request ID before trying again.

## Optional · Ten minutes of silence

One way to get a common outcome is **two-phase commit**. First a coordinator asks both writers to prepare. Each writer that agrees saves its promise durably and holds the resources it needs. Then the coordinator records one decision and distributes it. Committing requires both promises.

Dock has prepared and saved its promise to honor the decision. Ten minutes pass without another message. **Choose whether to commit, abort or wait.** Try your choice against two histories. In one, Cedar never prepared and the coordinator recorded an abort. In the other, Cedar prepared and received a commit decision that never reached Dock.

<details>
<summary>Interactive experience · Ten silent minutes at Dock</summary>

Show only Dock's durable prepare record, the hold on the stage and ten minutes of silence. Apply its chosen response to two copies of that same local view. Reveal each coordinator decision alongside Cedar's records. Mark any disagreement, or the hold still blocking another crew. Restore communication and deliver the decision to a waiting Dock. These are possible local traces with no assigned likelihoods.

</details>

A local commit would split the first decision. A local abort would split the second. Dock has to recover the coordinator's decision. Until then, it may hold locks that other crews need. Keep the request open and wait for verified success before confirming the shoot. This protocol alone gives no upper bound on the wait.

## Optional · Will the split last a season?

Return to the 88 and 84 split. During a stall, try a Mill shoot. It needs nothing from Dock, but it can still queue if every shared worker is waiting for Dock. Reserve some workers for independent jobs and try again. A company report that can't reach Dock has to wait or say which figures are missing.

Next season Cedar grows to 72. Its smallest possible partner brings the total to `72 + 18 + 12 = 102`. Put Cedar alone and the other three need `46 + 26 + 18 + 12 = 102`. No two-writer split fits. A third writer could take Mill, leaving loads of 84, 84 and 30 before coordination, if the move finishes in time. Once Cedar exceeds 88, even a writer of its own runs out of room with the report.

If the studios hire separate casts, the original split can use local transactions. If a larger single writer can handle the full peak through the next review and pass a recovery rehearsal, price that option too. It lets the crews keep taking turns in one database.

---

*Sources.* The studios are fictional. The [placement and overlap checks](../../../../research/extensions/review/distributed.md#independent-checks) used invented costs and hour-long classes. The shoots here use different durations. The [two-phase commit example](../../../../research/extensions/distributed.md#when-two-writers-must-agree) explains why agreement and serial execution matter separately. The [placement investigation](../../../../research/investigations/placement.md#can-the-proposed-owners-carry-it) covers load and [shared workers](../../../../research/investigations/placement.md#isolation-can-justify-a-split-on-an-idle-fleet). The figures give no measured transaction times.

[Distributed Systems](../README.md) · [Full sequence · Service levels and monitoring →](../../reliability/service-levels/lesson.md)
