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

You can pause at 08:04. Five of your 15 seconds go to stopping writers, verifying the final change and getting people editing again. Assume no changes arrive once the pause begins. All the rates hold steady.

**Can you finish in the pause? Would another minute of copying with edits open help?**

Each second before the rush clears six old changes. Four minutes clear 240 × 6 = 1,440. At 08:04, **360 remain**. Ten seconds of copying buys you 300. You need 12 seconds for those 360 changes and five for everything else, **17 seconds** overall.

Once the rush starts, the gap grows by six a second. At 08:05 it reaches 720. I'd keep the old database serving and wait for a quieter period. At the original rates, allow a minute per 360 outstanding changes. Check whether the old database can store the growing record of changes that long. Starting a fresh copy later might be cheaper.

## The progress bar says 100%

In an afternoon rehearsal the copier crashes and restarts. It declares victory when the highest change number any worker finished matches the last change on the original. You compare **all** the playlists for one listener at that same point. A deleted playlist leaves a record of its deletion. Each playlist has its own revision numbers.

| Original | New copy |
|---|---|
| *Rain*, deleted at revision 18 | *Rain*, playable at revision 17 |
| *Long Run*, playable at revision 9 | *Kitchen*, playable at revision 4 |

**Both sides have two rows. If you fix the deletion and skip ahead to the next change, what will this listener see?**

*Rain* disappears as intended. *Long Run* is still missing and *Kitchen* has appeared from nowhere. Checking every original against the copy would catch the missing playlist. Checking the other direction catches the extra one.

One worker may have finished while another left a gap. Or an old row from the snapshot may have arrived after the copier applied a deletion, bringing the playlist back to life. Repeating that sequence faithfully brings it back again.

With only this evidence, I'd take a fresh snapshot and pair it with an unbroken record of subsequent changes. Load the snapshot first, or make sure older rows can never replace newer revisions, even after deletion.

## When could you resume instead?

Find a point where the base copy is complete and **every change through that point** is safely recorded on the new side. Save that progress alongside the changes. If you can safely repeat everything after it, resume there. Keep each complete edit together with its result so a repeated request to add a song doesn't add it twice.

Compare playlist identities in both directions again. Does *Long Run* start with the song the listener moved? Check deletions and replies to repeated edits too. Try creating a playlist privately. Copying all the identifiers can still leave the number generator ready to reuse one.

## Optional · Buy twenty seconds

Suppose tomorrow the snapshot finishes loading 20 seconds earlier with the same 1,800 changes left and the same quiet rates. That clears an extra 120. The remaining 240 take eight seconds, leaving two seconds spare. Another 61 changes would break the limit. Even one edit accepted on the old side after the final check makes the comparison obsolete. Rehearse the five seconds of overhead with listeners already waiting to save.

---

*Sources.* The playlists adapt a [constructed comparison of interrupted copies](../../../research/investigations/migration.md#establish-what-the-two-copies-mean-at-the-same-instant). The [pause calculation](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) uses invented rates. [PostgreSQL's sequence behavior](../../../research/review/histories.md#independent-reading-notes) is one concrete reason to try the next write.

[Reliability and Production Engineering](README.md) · [Full sequence · Cutover →](cutover.md)
