# Webhook acknowledgments

Your team wants a test build for every push to the release branch. Even a change that gets backed out a minute later gets a build. When a developer asks what broke, you want the result for the exact code they pushed.

The repository host sends your service an HTTP request whenever it accepts a push. That's a **webhook**. Your service has two seconds to answer. A successful response lets the host stop trying. Otherwise it tries again for a limited time.

A build takes six minutes.

## Where would you put the HTTP 200?

You've checked the sender's signature and verified which repository and branch the event belongs to. A restart wipes the server's memory. Committed database records survive. An event ID alone can't retrieve a push. The host keeps the code available by revision for the whole recovery period.

**Which of these designs lets you send success soonest without losing a build?** If the host hears back in time, assume your server dies on the next line. What will tell a replacement worker which code to build?

1. You put the job on a queue in memory.
2. You save just the event ID in a database table of events you've seen.
3. You save the event and a pending build in one database transaction.
4. You finish the build and save its result.

In design 1 both queues can empty at once. The host retires its copy and the restart wipes yours. Design 2 is sneakier. Even if the host misses your reply and tries again, the next copy might hit the “already seen” check and get thrown away. Nobody has a job to run.

I'd choose 3. Save the repository, branch, push ID, exact revision and build instructions with the pending job. Either both the event and the job survive the transaction or neither does. A worker looks for unfinished jobs after every restart. Building the latest tip of the branch could test an entirely different change.

If the database goes quiet just as you commit, check whether the transaction went through. Withhold success until you can verify the work is safe. A later delivery that finds the saved job can get a 200 while the build is still running.

In design 4 the result is safe, but the two-second window closed at least five minutes and 58 seconds ago. The host may already have sent several more copies. Answering earlier costs you a durable queue and someone to notice when its oldest job has been waiting too long.

## The same push arrives three times

You commit the job. The response gets lost. The host sends event `e51` again, then another notification, `e64`, about the same push. In this example both contain push ID `p8`.

Which identifier should be unique in the build queue?

A unique receipt for `e51` handles its redelivery. To keep `e64` from starting a second job, make the repository and push ID unique together for the promised build. Record the receipt and create or find that job in the same transaction. Two real pushes can point to the same revision, so the revision alone would throw away work.

Suppose the build finishes before a delayed notification arrives. Look up the job's current result and leave it complete. If a separate build runner accepted the job just before your worker died, check with the runner using the saved job ID. One row in your queue can't tell you how many times another machine started the build.

## Turn off every notification for five minutes

At the start of the outage the branch points to revision A. At the end it points to A again. Suppose the host has exhausted its retries. **Can a scan of the current branches tell you how many builds you missed?**

| What happened during the outage | Builds owed | Revision a mirror should show |
|---|---:|---|
| Nobody pushed. | 0 | A |
| Someone pushed B, then restored A in a second push. | 2 | A |

A complete refresh can repair a mirror that only needs the current branches. Include deleted branches and preserve changes arriving during the refresh. Even finding revision B in the repository can't prove the release branch ever pointed to it.

For the build service I'd compare the job list against an independent history of accepted pushes before that history expires. Recover missing jobs from it, or report a gap if the history is unavailable. The host eventually stops retrying. A team that only wants a build of the current tip can instead scan for changes periodically and treat the webhook as a way to start sooner.

---

*Sources.* [Mail receipts and Stripe webhooks](../../../research/investigations/uncertain.md#who-may-discard-the-last-copy) illustrate how responsibility passes to a receiver. The [branch histories](../../../research/investigations/recovery.md#is-reconstructing-today-enough) are a thought experiment. The IDs, delivery rules and code retention here are assumptions about the fictional host.

[Distributed Systems](README.md) · [Full sequence · Broker delivery and consumer offsets →](broker-delivery.md)
