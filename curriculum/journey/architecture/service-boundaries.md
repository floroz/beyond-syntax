# Process and service boundaries

A designer adds a new logo to an invoice template. The first time the invoicing app tries to draw it in a PDF, the program crashes. Across town, a bookkeeper working on a different account clicks *Save invoice*. The site is down.

“We should turn PDF rendering into a service,” someone suggests in the incident review.

How much of that change would it take to keep the bookkeeper working?

## Pull the plug on the renderer

Saving an invoice puts the invoice and a request for its PDF in the same database. The request stays there until the PDF is ready. The bookkeeper can keep working while the PDF is still due. There's one copy of the app taking saves and no standby.

The bug kills the entire **process**, the running instance of the program that loads the logo. The machine and database stay up. The team can start the very same build twice, once to handle invoices and once to render PDFs. It can also change the rules about what gets released together.

| Plan | Running processes | Release policy |
|---|---|---|
| A | One handles both jobs | Update everything together |
| B | One for invoices, one for PDFs | Update both together, restart either after a crash |
| C | One for invoices, one for PDFs | Update or roll back either on its own |

Invoice 71 is saved and waiting for its PDF. Rendering it kills the process. Before anyone restarts it, the bookkeeper tries to save invoice 72, which uses a plain template.

**Pick the smallest change that lets 72 through. Which PDF requests should you find after restart in each plan?**

With A, there's nobody left to save 72. Only 71 is waiting. With B and C, the invoicing process can still save 72. Both PDFs are waiting.

The longer list is good news for the bookkeeper. It means a second invoice made it through. I'd start with B for this crash. Someone has to supervise and restart the second process and limit how much memory it can use. I'd also set aside the troublesome job after repeated failures so it can't keep crashing every replacement before 72 gets a turn.

## Try a different failure

Run the test again without the crash. Give another database connection an exclusive lock that blocks both reading the PDF requests and writing invoices. Neither operation is allowed to wait.

Now the renderer can't fetch 71 and the bookkeeper can't save 72 in **any** plan. If the real incident began when PDF workers took all the database connections, I'd limit their share and test invoice saves under load. A separate release still needs a connection. Losing the whole machine could take both processes down too.

## A release freeze

Imagine a template bug stops every PDF and the fix is ready. It can read all existing jobs. Invoicing releases are frozen for another 24 hours, with no exceptions. Customers need their PDFs today. **Which plan lets you ship the fix in time?**

Under B the repair has to wait. Under C you can replace the renderer while the original invoicing program keeps running. This is the benefit of **independent deployment**. Even a team that produces a single build can get it if the two roles may run different versions.

Suppose ten invoices arrive each hour. After the fix the renderer can finish 30 PDFs an hour. **How long after the freeze ends will it take to clear the extra work caused by waiting?**

The wait adds 24 × 10 = **240 PDFs**. New invoices still use ten of the 30 slots each hour. The remaining 20 clear those extra 240 in **12 hours**, ignoring replacement time. A renderer that can finish only ten an hour never catches up.

That delay could justify independent deployment for even one urgent fix a year. If an emergency exception lets you make the repair today, the case gets weaker. Look at actual blocked fixes and deadlines before taking on the work of tracking live versions and testing which ones can safely run together.

## Optional · Can you undo just half a release?

An invoice used to have a single logo. Now a customer needs two. The app will replace the stored `logo` field with a list called `logos`. The renderer reads the stored instructions when it starts each job.

The team rolls back the invoicing app after an update goes wrong. Three jobs are still waiting. **Which jobs can the original renderer finish? Which can a renderer that expects only lists finish?**

| Invoice | App that saved it | Fields the renderer finds |
|---|---|---|
| 83 | Original | `logo` |
| 84 | Updated | `logos` |
| 85 | Original, after rollback | `logo` |

Rolling back the renderer too leaves 84 unreadable. A reader that understands only lists strands 83 and 85.

First release a renderer that accepts both forms. Check that every running renderer has it before letting the app write lists. Keep support for single logos as long as old jobs can run again or a supported rollback can create more. As soon as a list is stored, the original renderer becomes an unsafe rollback target.

Even a joint release has to read yesterday's jobs. If nearly every update needs both roles to move together, I'd consider joining the releases again. Keeping two processes still protects the bookkeeper from that logo crash.

---

*Sources.* The invoice app and rates are invented. [Local process and lock tests](../../../research/extensions/architecture.md#separate-deployment) used a mail worker and SQLite. In a [release rehearsal](../../../research/extensions/architecture.md#replacing-a-running-mailer) the joint policy blocked the patch, then replaced both processes. Independent deployment replaced only the worker. The test used saved addresses for the format change and measured no production costs. [Segment's experience and AWS's rollout guidance](../../../research/extensions/architecture.md#reading-notes) describe shared crash risk and the order of compatible changes.

[Software Architecture and Design](README.md) · [Full sequence · Event loops, threads and processes →](../concurrency/execution-models.md)
