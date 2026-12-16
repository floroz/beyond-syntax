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

## Open the old drawing somewhere private

At 08:01 you get the staircase back. You also lose the corrected roof measurement and give the contractor access again. At 08:05 the roof and permissions are right. The cleanup job has deleted the staircase all over again.

I'd recreate 08:01 in a separate, protected environment. Keep the old copy from publishing drawings, running scheduled jobs or emailing collaborators. If the architect had saved a change at 08:01:30, I'd aim for the last instant before the deletion instead.

Check the model opens and belongs to the design, that the studio still owns it and that this deletion really was a mistake. Copy over just the missing content and its attachment under the studio's **current** permissions. Keep a record of the exact deletion you inspected. Require that same deletion to be the latest change when you write the repair.

While you prepare the import, the architect uploads a replacement from a laptop. **What should your import do now?**

It should fail the check and leave the replacement alone. Compare both designs and have the authorized owner choose what to keep. Checking the version before starting the import would leave time for the laptop upload to slip through.

## When does the clock stop?

The studio can tolerate 15 minutes without a usable design and at most five minutes of lost edits. The first limit is its **recovery time objective**. The second is its **recovery point objective**.

Return to the original drill, with no laptop upload. Discovery takes three minutes. Fetching the backup and playing it forward takes eight more. Checking the content, importing it and opening it successfully under normal load take another six. A comparison shows every valid edit survived.

**Which objective did you meet?**

The architect can work again at **08:19**. The clock started at the deletion, giving **3 + 8 + 6 = 17 minutes**, two minutes over the time limit. The studio lost zero minutes of legitimate work, inside its five-minute limit. The backup could be days old if a complete history carries it far enough forward.

Include the actual application in those six minutes. Open the attachment as the architect, verify the contractor is denied, check the roof measurement and look for changes outside the repair. A cached *File missing* can outlive the repair. If the backup contained only a link to the model, you'd also have to recover the file and verify its permissions wherever it lives.

## When the whole copy will do

A separate display in the studio lobby shows yesterday's approved design. Its local database contains only that publication. The database is damaged, but the studio has the original publication and nothing has changed since. A verified full replacement may get the display working faster. If the display also collected visitor comments today, preserve those before using that shortcut.

---

*Sources.* The [restore exercise and incident accounts](../../../research/investigations/recovery.md#can-this-backup-repair-this-unit) distinguish a hypothetical repair from recovery work at GitLab, Atlassian and Google. The [17-minute calculation](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) assumes the attachment is recoverable. The studio's targets are illustrative.

[Reliability and Production Engineering](README.md) · [Full sequence · Reconciliation →](reconciliation.md) · [Route map](../month.md#week-4--operating-and-recovering-a-service) · [Short route · Closing incident →](../reopening.md)
