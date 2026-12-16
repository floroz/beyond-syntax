# Process and service boundaries

A designer adds a new logo to an invoice template. The first time the invoicing app tries to draw it in a PDF, the program crashes. Across town, a bookkeeper working on a different account clicks *Save invoice*. The site is down.

“We should turn PDF rendering into a service,” someone suggests in the incident review.

How much of that change would it take to keep the bookkeeper working?

## Try to save invoice 72

Saving an invoice puts the invoice and a request for its PDF in the same database. The request stays there until the PDF is ready. The bookkeeper can keep working while the PDF is still due. There's one copy of the app taking saves and no standby.

The bug kills the entire **process**, the running instance of the program that loads the logo. The machine and database stay up. The team could start the same build twice, once for invoices and once for PDFs. It could also change the rules about what gets released together.

| Plan | Running processes | Release policy |
|---|---|---|
| A | One handles both jobs | Update everything together |
| B | One for invoices, one for PDFs | Update both together, restart either after a crash |
| C | One for invoices, one for PDFs | Update or roll back either on its own |

Invoice 71 is saved and waiting for its PDF. Rendering it kills the process. Before anyone restarts it, the bookkeeper tries to save invoice 72, which uses a plain template.

**Pick the smallest change that lets 72 through.** Cross out the process that loads the logo. Follow the bookkeeper's click through what's left. Which requests will be waiting when the renderer comes back?

<details>
<summary>Interactive experience · Crash the renderer and try the next save</summary>

Choose A, B or C to draw the invoice and PDF roles above one store. Enclose each process with a solid line and label which roles must ship together. Start with 71 pending. Load the logo, remove the entire failed process and try saving 72. At restart pause before any PDF finishes. Leave the save result beside the pending invoice numbers.

Reset with 71 alone. This time keep both roles alive and have a separate connection take an exclusive database lock. Try fetching 71 and saving 72 with no time to wait. Trace each attempt to the point where it stops. Release the lock to inspect the store.

Run the two failures separately in the browser. Use the fictional invoice records and process rules above. The underlying local experiments used a mail worker.

</details>

In A you crossed out the only process that can save an invoice. Only 71 is waiting. In B and C the invoicing process can still save 72. Both PDFs are waiting.

The **longer queue** is good news for the bookkeeper. It means a second invoice made it through. I'd start with B for this crash. Someone has to supervise and restart the second process and limit its memory use. I'd set aside the troublesome job after repeated failures so it can't keep crashing every replacement before 72 gets a turn.

Now try the incident without the crash. Another connection holds an exclusive lock that blocks both reading the PDF requests and writing invoices. Neither operation can wait. Trace both paths again. Every plan ends at the locked database. The renderer can't fetch 71 and the bookkeeper can't save 72.

If the incident began when PDF workers took all the database connections, I'd limit their share and test invoice saves under load. A separate release still needs a connection. Losing the whole machine could take both processes down too.

## A repair is ready. Can it ship today?

Start fresh with two running processes and an empty queue. A template bug stops every PDF. The fix can read all existing jobs, but invoicing releases are frozen for another **24 hours** with no exceptions. Customers need their PDFs today.

Ten invoices arrive each hour. After the fix the renderer can finish 30 PDFs an hour. Ignore replacement time.

**Choose B or C and try to deploy the repair.** Count the waiting jobs at hour 24. How many of the next hour's 30 slots can you spend on that backlog while keeping up with new arrivals? When will the queue be empty again? Try the other release policy with the same two processes.

<details>
<summary>Interactive experience · Spend the first hour after the freeze</summary>

Hold the two process outlines fixed and switch only the release policy. Try replacing the renderer at hour zero. Mark which versions can run under the freeze, then advance the clock one hour at a time or jump to hour 24. Plot pending PDFs as the difference between arrivals and completed jobs.

At hour 24 install any blocked repair. Ask the reader to predict how many of the next 30 slots the incoming invoices need. Compare the prediction with ten arrivals, fill one slot per arrival and use any remaining slots for waiting jobs. Repeat by the hour. Let the reader cut capacity to ten and watch the next hour's queue. Compare with permission for an emergency joint release at hour zero.

Use invented whole-hour rates and an empty starting queue for each browser replay. Show unused capacity only in the hour it was available.

</details>

Under B the repair has to wait. Under C you can replace the renderer while the original invoicing program keeps running. That's **independent deployment**. Even a team that produces a single build can get it if the two roles may run different versions.

Under C the repaired renderer can keep up from the first hour. Under B the wait adds 24 × 10 = **240 PDFs**. New invoices still use ten of the 30 slots each hour. The remaining 20 clear those extra 240 in **12 hours**, at hour 36. A renderer that can finish only ten an hour never catches up.

Suppose the team can get an emergency exception to release both roles at hour zero. **How many hours would C save now?** Would you still pay for tracking live versions and testing which ones can safely run together?

With the exception, either plan can start clearing jobs immediately. I'd look at actual blocked fixes and deadlines. Even one urgent fix a year could justify independent deployment if the freeze really does hold.

## Optional · Can you undo just half a release?

An invoice used to have a single logo. Now a customer needs two. The app replaces the stored `logo` field with a list called `logos`. The renderer reads the stored instructions when it starts each job.

An update goes wrong and the team rolls back the invoicing app. Three jobs are still waiting.

| Invoice | App that saved it | Fields the renderer finds |
|---|---|---|
| 83 | Original | `logo` |
| 84 | Updated | `logos` |
| 85 | Original, after rollback | `logo` |

**Pick a renderer to run after the rollback.** Cross off the jobs the original reader can handle. Start again with one that expects only lists. What must a safe rollback version understand?

<details>
<summary>Interactive experience · Read the jobs a rollback left behind</summary>

Place the three saved instructions beside the renderer. Show one logo name for 83 and 85 and two names in the list for 84. Switch between the original reader, a list-only reader and one that accepts either form. Step through the jobs and underline the field each reader looks for. Leave unreadable jobs in place with the missing field named. Rewind to the same three local records whenever the reader changes.

</details>

Rolling back the renderer too leaves 84 unreadable. A reader that understands only lists strands 83 and 85. Rolling back the writer didn't rewrite a single waiting job.

First release a renderer that accepts both forms. Check that every running renderer has it before letting the app write lists. Keep support for single logos as long as old jobs can run again or a supported rollback can create more. As soon as a list is stored, the original renderer becomes an unsafe rollback target.

Even a joint release has to read yesterday's jobs. If nearly every update needs both roles to move together, I'd consider joining the releases again. Keeping two processes still protects the bookkeeper from that logo crash.

---

*Sources.* The invoice app and rates are invented. [Local process and lock tests](../../../../research/extensions/architecture.md#separate-deployment) used a mail worker and SQLite. In a [release rehearsal](../../../../research/extensions/architecture.md#replacing-a-running-mailer) the joint policy blocked the patch, then replaced both processes. Independent deployment replaced only the worker. The test used saved addresses for the format change and measured no production costs. [Segment's experience and AWS's rollout guidance](../../../../research/extensions/architecture.md#reading-notes) describe shared crash risk and the order of compatible changes.

[Software Architecture and Design](../README.md) · [Full sequence · Event loops, threads and processes →](../../concurrency/execution-models/lesson.md)
