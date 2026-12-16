# Live migration

You're moving saved playlists to a bigger database. Before the copy finishes, a listener drags the last song on *Long Run* to the top. On the old database it plays first. On the new one it's still the finale.

You could block edits for the entire copy. The music app can spare 15 seconds. The copy takes most of the night.

Only the old database accepts edits during the move. You take a **snapshot**, a picture of all the playlists at one instant, and save an ordered record of changes from that instant onward. Once the picture loads, the new database can play through the changes in order. The listener's edit is in there somewhere. So are all the edits people keep making while you catch up.

## Fifteen seconds without edits

At 08:00 the picture finishes loading. You have 1,800 changes left to apply and check. Rehearsals give you these rates under normal load.

| Time | Changes arriving each second | Changes the new database can apply and check each second |
|---|---:|---:|
| 08:00 to 08:04 | 24 | 30 |
| From 08:04 through the morning rush | 36 | 30 |

The earliest you can pause is 08:04. Five of your 15 seconds go to stopping writers, verifying the final change and getting people editing again. Assume no changes arrive once the pause begins. All the rates hold steady.

**Pick a pause at 08:04 or 08:05. How much work will still be waiting? If neither pause fits, which copy should listeners keep using?**

<details>
<summary>Interactive experience · Catch the last edit before the morning rush</summary>

Keep the listener's two starting song orders beside a strip of recorded edits. The move belongs to that stream, with its precise position unknown. Until the backlog clears, mark the current order on the copy as unverified. Assume nobody moves another song on this playlist. Plot changes still waiting as the reader advances from 08:00 to either pause. Each second adds arrivals and subtracts verified copies at the rehearsal rates.

At the chosen pause stop arrivals. Lay the remaining work across a 15-second strip, reserving five seconds for the other steps. Label any overrun or spare time and leave the arithmetic visible. Rewind with the same 1,800 changes at 07:59:40 and quiet rates until 08:04. The browser uses fixed rates and never assigns a completion time to the individual song move.

</details>

Each second before the rush clears six old changes. Four minutes clear 240 × 6 = 1,440. At 08:04, **360 remain**. Ten seconds of copying buys you 300. You need 12 seconds for those 360 changes and five for everything else, **17 seconds** overall.

Once the rush starts, the gap grows by six a second. At 08:05 it reaches 720. Copying those takes 24 seconds, for a 29-second pause. I'd keep the old database serving and wait for a quieter period. At the original rates, allow a minute per 360 outstanding changes. Check whether the old database can store the growing record of changes that long. Starting a fresh copy later might be cheaper.

What would buy enough time? If the picture finished loading **20 seconds earlier** with the same backlog, the extra quiet time would clear 120 changes. At 08:04 the remaining 240 would take eight seconds, leaving two seconds spare. Another 61 changes would break the limit. Rehearse the five seconds of overhead with listeners already waiting to save.

Even a pause that fits leaves a second question. How do you know everything the copier marked complete actually reached the new library?

## The progress bar says 100%

In an afternoon rehearsal the copier crashes and restarts. It declares victory when the highest change number any worker finished matches the last change on the original. You compare **all** the playlists for one listener at that same point. A deleted playlist leaves a record of its deletion. Each playlist has its own revision numbers.

| Original | New copy |
|---|---|
| *Rain*, deleted at revision 18 | *Rain*, playable at revision 17 |
| *Long Run*, playable at revision 9 | *Kitchen*, playable at revision 4 |

**Repair the deletion and open the resulting library. What will the listener see? Decide where you could safely restart, given only these two inventories and the progress bar.**

<details>
<summary>Interactive experience · Open the library behind “100%”</summary>

Start this separate rehearsal with two rows on each side and a shared marker for the history point being compared. Apply just the deletion to the copy and switch between stored rows and playable titles. Select each original to find its match, then reverse direction. Leave unmatched names on the side where they actually exist.

Compare replacing the copy from the original with resuming after the highest finished change. At “100%” the copier sees no later changes to replay, so the gaps survive a restart. Show one possible history where a worker finished the final change while an earlier one was still waiting.

</details>

*Rain* disappears as intended. *Long Run* is still missing and *Kitchen* has appeared from nowhere. Checking every original against the copy would catch the missing playlist. Checking the other direction catches the extra one.

One worker may have finished while another left a gap. Or an old row from the snapshot may have arrived after the copier applied a deletion, bringing the playlist back to life. Repeating that sequence faithfully brings it back again.

With only this evidence, I'd take a fresh snapshot and pair it with an unbroken record of subsequent changes. Load the snapshot first, or make sure older rows can never replace newer revisions, even after deletion.

## When could you resume instead?

Find a point where the base copy is complete and **every change through that point** is safely recorded on the new side. Save that progress alongside the changes. If you can safely repeat everything after it, resume there.

Try a shorter rehearsal. At a verified restart point *Long Run* contains songs A, B, C at revision 8. Edit 42 says “move the last song to the front.” The copier applies it, then crashes before advancing its progress marker. **What will play first if you run that instruction again? What should the listener get back for a repeat of edit 42?**

<details>
<summary>Interactive experience · Play the same edit twice</summary>

Move the song and stop with the playlist at revision 9 and the marker still at the restart point. Restart once with only the changed playlist saved, then again with the edit number and result saved alongside it. Follow the first song and the reply to edit 42 in each run. Try the same instruction under a fresh number to check that the listener can make another move.

</details>

The first move gives C, A, B. Doing the work twice gives B, C, A. Save edit 42 and its result together with the changed playlist. A repeat can then return revision 9 with C still first. A fresh request to move the last song would put B first.

Compare playlist identities in both directions again. Does *Long Run* start with the song the listener moved? Check deletions and replies to repeated edits too. Try creating a playlist privately. Copying all the identifiers can still leave the number generator ready to reuse one.

Do the final check while the old side is barred from accepting edits. Even one edit accepted there afterward makes the comparison obsolete.

---

*Sources.* The playlists adapt a [constructed comparison of interrupted copies](../../../../research/investigations/migration.md#establish-what-the-two-copies-mean-at-the-same-instant). The [pause calculation](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) uses invented rates. [PostgreSQL's sequence behavior](../../../../research/review/histories.md#independent-reading-notes) is one concrete reason to try the next write.

[Reliability and Production Engineering](../README.md) · [Full sequence · Cutover →](../cutover/lesson.md)
