# Disaster recovery

The architect opens the design for a library staircase. Yesterday's drawing, the notes and the attached model are gone. You check the spare database. It copied the deletion perfectly.

There's a backup. Before you restore it, look at what else happened in the studio.

| Time | Change |
|---|---|
| 08:01 | The staircase design is intact. |
| 08:02 | A cleanup job deletes it by mistake. |
| 08:03 | An architect corrects a measurement on the roof plan. |
| 08:04 | The studio withdraws a former contractor's access to both designs. |
| 08:05 | The team discovers the loss and stops the job. |

In this invented drill, a backup plus a continuous record of changes can reproduce the whole database at any point in those four minutes. Playing a change again repeats its effect. The attached model lives in the database. No one edited the staircase between 08:01 and the deletion.

**Where would you restore the backup, and at what point would you stop playing back changes?** Predict what happens to the staircase, the roof and the contractor if you replace the live database with the 08:01 copy or the 08:05 copy.

<details>
<summary>Interactive experience · Wind back one copy of the studio</summary>

Keep the live workspace at 08:05 beside a protected restore. Turn off outward actions on the restore. Step its local history through the five rows above or pick a time directly. Preview a full replacement without applying it. Each step runs three checks in view. Can the architect open the staircase model? Is the roof measurement current? Can the former contractor still get in?

Move across 08:02 in both directions. Keep a written change list beside the checks so the reader can identify exactly which event would undo a wanted result. This drill assumes complete replay and an attachment stored with the design.

</details>

## Open the old drawing somewhere private

At 08:01 you get the staircase back. You also lose the corrected roof measurement and give the contractor access again. At 08:05 the roof and permissions are right. The cleanup job has deleted the staircase all over again.

I'd recreate 08:01 in a separate, protected environment. Keep the old copy from publishing drawings, running scheduled jobs or emailing collaborators. If the architect had saved a change at 08:01:30, I'd aim for the last instant before the deletion instead.

Check that the model opens and belongs to the design, that the studio still owns it and that this deletion really was a mistake. You can import the drawing, notes and attachment separately from permissions.

While you prepare the import, the architect uploads a replacement from a laptop. **Choose what to bring over and when to check the live design. What should happen if the upload lands between inspection and import?**

<details>
<summary>Interactive experience · Let a laptop save between two checks</summary>

Place the protected staircase files alongside the live deletion record. Select the drawing, notes and model as one repair under current permissions. Inspect the deletion and keep its identifier on the proposed repair. Choose either to rely on that inspection or to require that exact deletion to remain current at the instant of writing.

Insert a laptop save, then step the import. Show the current record, the saved condition and what the architect can now open. Rewind to compare both checks on the same local sequence. When the condition fails, keep both versions available for owner review outside the live design.

</details>

On paper, cross out “deleted” and write “laptop version” between inspecting the design and saving the repair. A check made only during inspection still gives the import permission to overwrite the architect's work.

I'd copy the missing content and its attachment under the studio's **current** permissions. Make the write conditional on the exact deletion I inspected still being the latest change. The new upload stops that write. Compare both designs and have the authorized owner choose what to keep.

## When does the clock stop?

The studio can tolerate 15 minutes without a usable design and at most five minutes of lost edits. The first limit is its **recovery time objective**. The second is its **recovery point objective**.

Return to the original drill, with no laptop upload. Discovery takes three minutes. Fetching the backup and playing it forward takes eight more. Checking the content, importing it and opening it successfully under normal load take another six. A comparison shows every valid edit survived.

**Mark the first instant the architect can work again. Which objective did you meet?** Count the lost edits separately from the time spent restoring.

<details>
<summary>Interactive experience · Decide when to stop the recovery clock</summary>

Reset to the local history without the laptop save. Lay discovery, replay and validation end to end from 08:02. Select the moment to declare recovery, then step through what the architect can actually do at that point. At the end of replay, the model opens only on the private copy. Finish by opening it live under normal load, checking the roof and testing the contractor's access.

Compare the chosen time and the first verified live opening with the 15-minute limit. Separately match legitimate edits against the repaired workspace and show the gap against the five-minute allowance. Both measures use the fixed drill records above.

</details>

The architect can work again at **08:19**. The clock started at the deletion, giving **3 + 8 + 6 = 17 minutes**, two minutes over the time limit. The studio lost zero minutes of legitimate work, inside its five-minute limit. The backup could be days old if a complete history carries it far enough forward.

Include the actual application in those six minutes. Open the attachment as the architect, verify the contractor is denied, check the roof measurement and look for changes outside the repair. A cached *File missing* can outlive the repair. If the backup contained only a link to the model, you'd also have to recover the file and verify its permissions wherever it lives.

## When the whole copy will do

A separate display in the studio lobby shows yesterday's approved design. Its local database contains only that publication. The database is damaged, but the studio has the original publication and nothing has changed since. A verified full replacement may get the display working faster. If the display also collected visitor comments today, preserve those before using that shortcut.

---

*Sources.* The [restore exercise and incident accounts](../../../../research/investigations/recovery.md#can-this-backup-repair-this-unit) distinguish a hypothetical repair from recovery work at GitLab, Atlassian and Google. The [17-minute calculation](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) assumes the attachment is recoverable. The studio's targets are illustrative.

[Reliability and Production Engineering](../README.md) · [Full sequence · Reconciliation →](../reconciliation/lesson.md) · [Route map](../../month.md#week-4--operating-and-recovering-a-service) · [Short route · Closing incident →](../../reopening/lesson.md)
