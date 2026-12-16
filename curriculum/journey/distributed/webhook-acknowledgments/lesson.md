# Webhook acknowledgments

Your team wants a test build for every push to the release branch. Even a change that gets backed out a minute later gets a build. When a developer asks what broke, you want the result for the exact code they pushed.

The repository host sends your service an HTTP request whenever it accepts a push. That's a **webhook**. Your service has two seconds to answer. A successful response lets the host stop trying. Otherwise it tries again for a limited time.

A build takes six minutes.

## Where would you put the HTTP 200?

You've checked the sender's signature and verified which repository and branch the event belongs to. A restart wipes the server's memory. Committed database records survive. An event ID alone can't retrieve a push. The host keeps the code available by revision for the whole recovery period.

Event `e51` announces push `p8` of revision B to the release branch. Allow enough time for any of the short saves and a reply within two seconds. As soon as the host receives HTTP 200, your server dies. By the time the replacement starts, the branch points to A again.

**Choose the earliest moment you'd send 200. Then put yourself in the replacement worker's chair. Which surviving record tells you what to build?** Try a job in memory, a saved event ID alone, a receipt and pending job committed together, or a saved build result. On paper, cross out everything in memory. Cross out the host's delivery only if the reply arrived in time. Otherwise leave a retry due.

<details>
<summary>Interactive experience · Recover the build after the reply</summary>

Show the host's outstanding delivery, the receiver's memory and its durable records beside a two-second reply window. Choose a save plan and step through it. Let the reader send 200 at a step boundary. Retire the host copy on timely receipt and restart the receiver immediately. If the reader waits for the build, show the host scheduling a retry at two seconds. Compress the remaining build time. Save the result against the push and restart after the late reply, with the retry still due.

Switch to the worker's view. Hide the original payload. Let the reader inspect surviving rows, try an event lookup or fetch code by branch or recorded revision. Compare the chosen build with the promised push. Rewind the receipt-and-job plan and lose the database's commit confirmation. Withhold 200 through the deadline. On redelivery, check both possible outcomes. Reuse the committed pair or save both rows if the transaction aborted. All deliveries, commits and code lookups use local fictional records.

</details>

A job in memory disappears with the server. A lone `e51` survives but leads nowhere. Worse, if the host misses the 200 and tries again, the next copy could hit the “already seen” check and get thrown away. Checking out the branch would build A.

I'd save the receipt and a pending job in one transaction. Give the job the repository, branch, push ID, exact revision and build instructions. Now a replacement can fetch B by name. Send 200 as soon as you can verify the commit. If the database goes quiet, withhold success and check what survived. A later delivery that finds the saved job can get a 200 while the build is still running.

Waiting for the build result misses the deadline by at least 358 seconds. Answering earlier transfers responsibility to your team. Someone has to scan for unfinished jobs after every restart and notice when the oldest one has been waiting too long.

## The same push arrives three times

Start again with a committed job for `p8`. This time the HTTP 200 gets lost. The host sends `e51` again, then `e64` about the same push. Finally `e72` announces another push `p9` of the same revision B in the same repository.

**Choose what must be unique in the build queue.** Try event ID, revision or the pair of repository and push ID. Keep a separate list of event receipts. Which rows does each delivery find or create?

<details>
<summary>Interactive experience · Sort the release desk's incoming mail</summary>

Seed the browser's receipt book and build queue with the first delivery. Select a queue rule, then admit each envelope in order. Link its event ID to the receipt found or inserted and its chosen key to the corresponding job. Show which push each job actually covers. Commit both lookups and any new rows together.

Let the reader finish the first job before admitting the next envelope. Preserve its result whenever a delivery finds that job. Restart from the initial pair of records to compare queue rules.

</details>

With one receipt per event, the repeat of `e51` finds its receipt. A queue keyed by event still creates another job for `e64`. A queue keyed by revision quietly folds `p9` into `p8`.

I'd make repository and push ID unique together. The final ledger has **three receipts and two jobs**. Both `e51` and `e64` point to the job for `p8`, even if it already finished. Only `e72` needs the job for `p9`.

If a separate runner accepted a job just before your worker died, check with the runner using the saved job ID. One row in your queue can't tell you how many times another machine started the build.

## Turn off every notification for five minutes

At the start of the outage the branch points to revision A. At the end it points to A again. Suppose the host has exhausted its retries. **Can a scan of the current branches tell you how many builds you missed?** Sketch two histories that would give you the same scan but leave you owing different numbers of builds.

| What happened during the outage | Builds owed | Revision a mirror should show |
|---|---:|---|
| Nobody pushed. | 0 | A |
| Someone pushed B, then restored A in a second push. | 2 | A |

A complete refresh can repair a mirror that only needs the current branches. Include deleted branches and preserve changes arriving during the refresh. Even finding revision B in the repository can't prove the release branch ever pointed to it.

For the build service I'd compare the job list against an independent history of accepted pushes before that history expires. Recover missing jobs from it, or report a gap if the history is unavailable. The host eventually stops retrying. A team that only wants a build of the current tip can instead scan for changes periodically and treat the webhook as a way to start sooner.

---

*Sources.* [Mail receipts and Stripe webhooks](../../../../research/investigations/uncertain.md#who-may-discard-the-last-copy) illustrate how responsibility passes to a receiver. The [branch histories](../../../../research/investigations/recovery.md#is-reconstructing-today-enough) are a thought experiment. The IDs, delivery rules and code retention here are assumptions about the fictional host.

[Distributed Systems](../README.md) · [Full sequence · Broker delivery and consumer offsets →](../broker-delivery/lesson.md)
