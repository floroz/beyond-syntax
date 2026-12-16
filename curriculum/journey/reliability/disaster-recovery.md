# Disaster recovery · How much should we restore?

At 08:02 a cleanup job deletes the access instructions for West 2, including an attached floor plan. The standby faithfully copies the deletion. At 08:03 a clerk changes the instructions for East 1. At 08:04 a former contractor loses access to both rooms.

At 08:05 the desk discovers the loss. Bookings and access rules are intact. The cleanup job has stopped. A backup taken before 08:01 plus a continuous history of changes can reproduce the entire database from 08:01 through 08:05. The floor plan itself is stored there. Replaying a change repeats its original effect.

**Pick a recovery point and a destination.** Restore the live database to 08:01, replay to 08:05, or recover into an isolated copy and move selected content. Decide what the former contractor should see and which version of East's instructions should survive.

## Use the backup as a source

At 08:01 West's instructions exist. So does the contractor's access. Replacing the whole database would also remove East's edit and potentially other bookings. Replaying straight through 08:05 preserves the withdrawal and East's edit but loses the instructions again. The bad deletion is part of the history.

Assume West had no valid edits between 08:01 and deletion. Otherwise aim just before the bad change. Recover 08:01 in a protected environment where old jobs cannot send mail, issue refunds or publish files. Inspect the floor plan and its references. Verify that West still belongs to the same venue and that the deletion was mistaken. Use **current** access rules. Move only the missing content and required attachment. As part of that write, require the live deletion to have the revision you inspected.

In a separate trial the clerk uploads a replacement while you prepare the import. Predict the result. The condition must fail. Compare the replacement with the recovered copy and ask the authorized room owner which content to keep. A restore that always succeeds can silently erase the repair already made by the clerk.

If the backup contained only a link, restoring it could leave the plan missing. Check the referenced file and its permissions separately. Before declaring success, open the attachment as an authorized clerk, verify denial for the contractor, check East's edit and compare changes outside West against the planned repair. Check the desk's actual view too. It may still remember a missing file.

## Start the recovery clock at the failure

The venue allows 15 minutes without usable instructions and loss of at most five minutes of recent edits. These are its **recovery time objective** and **recovery point objective**. In the drill, discovery takes three minutes, fetching and replaying the backup takes eight more, and validation, import and a successful desk read under load take six.

Did the team meet either objective? The desk works again at **08:19**, 17 minutes after the deletion. It misses the time objective by two minutes. In the original drill, if comparison proves every legitimate change survived, the actual loss of valid edits is zero, within the five-minute limit. The age of the base backup alone tells you neither result.

## Try a smaller system

A separate kiosk database contains only yesterday's published map. Every copy is damaged, the entire kiosk can return to the same point, and nothing valid changed since publication. A verified full replacement may be quicker here. Rehearse the full route through the first successful lookup. If the kiosk also took offline orders this morning, preserve those before considering that shortcut.

*Evidence.* This drill and its targets are invented. [The recovery investigation](../../../research/investigations/recovery.md#can-this-backup-repair-this-unit) describes restore boundaries and cases where related records complicated real recoveries.

[Reliability](README.md) · [Full sequence · the queue is shrinking and time is running out →](reconciliation.md) · [Month · day 19](../month.md#week-4--operate-the-service-people-already-depend-on) · [Day 20 →](../reopening.md)
