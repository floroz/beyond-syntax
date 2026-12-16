# Backpressure and admission

A cyclist types two addresses into your route planner. A spinner appears beside each one. You check the service that turns addresses into map coordinates. Its queue has been empty all morning.

You find the two addresses one step earlier, in the planner itself. They’re waiting behind a list of bike repair shops going onto the map.

## Two places for six jobs

Go back to the start of the map update. The address service can work on two jobs at once. It starts a job immediately or refuses it without doing any work. Once started, a job runs to completion. The planner holds anything still waiting and chooses which jobs to send first.

| Work reaching the planner | Arrives | Time per job | Results needed by |
|---|---:|---:|---:|
| Four batches of shop addresses | 0 s | 4 s | 10 s |
| The cyclist’s two addresses | 1 s | 1 s | 5 s |

The map needs all four batches. The cyclist needs both coordinates. Finishing exactly on time counts. The planner knows how long each job takes. If a job misses its last chance to start on time, the planner records the miss and sets it aside for follow-up.

At second 0 the planner starts two batches. At second 1, all four remaining jobs are waiting.

**At second 4, which two jobs would you send? How long will the last batch have waited by the time it starts?** Assume that you learn of a free place instantly and sending takes no time.

## Who finishes by second 5?

Send the oldest jobs first and the last two batches finish at 8. The cyclist’s addresses needed to start by 4. They’ve lost their only chance.

Send the jobs with the earliest deadlines first and the coordinates come back at 5. The remaining batches run from 5 to 9. Holding them back for one extra second saves the route and still gets every shop onto the map in time.

The longest wait for a batch is now **five seconds**. The address service records zero seconds of queueing under either policy. Start the clock where the planner first got the work.

## What if we keep trying?

The rule about what the service lets in is **admission control**. Here it caps the number of jobs running together at two. When the planner waits for the service to signal a free place before sending more work, that feedback is **backpressure**. We can change how often we send without changing who goes first.

Try sending every pending job once a second, starting on arrival. At each second, release completed jobs first, then make attempts in the chosen order. Refusals take no time. **If the oldest jobs still go first, do the extra attempts get the cyclist a route?**

With the oldest first, the first two batches each get in on one attempt. The other two each try at 0, 1, 2, 3 and 4. Each of the cyclist’s addresses tries at 1, 2, 3 and 4. That’s **2 + 10 + 8 = 20** calls for four starts.

| Send rule | Who goes first | Calls | Refusals | Longest wait at planner | Timely batches | Timely coordinates |
|---|---|---:|---:|---:|---:|---:|
| Every second | Oldest | 20 | 16 | 4 s | 4 of 4 | 0 of 2 |
| On signal | Oldest | 4 | 0 | 4 s | 4 of 4 | 0 of 2 |
| Every second | Earliest deadline | 22 | 16 | 5 s | 4 of 4 | 2 of 2 |
| On signal | Earliest deadline | 6 | 0 | 5 s | 4 of 4 | 2 of 2 |

Where did the extra two calls in the third row come from? The last two batches get refused at 4 and try again at 5.

I’d wait for signals and serve the earlier deadlines first. That puts four pending jobs in the planner at the busiest point. Give that queue a limit. Keep the original arrival time and ID of each accepted job until you can account for its result or tell the caller it missed. If routes keep jumping the queue, the oldest shop batch will tell you when the map is in trouble.

## A signal arrives one second late

Now the planner knows both places are free at zero, but subsequent notifications take one second to arrive. At 4 the service is idle. What does the planner know? Would you still wait for a signal?

It still thinks both places are occupied. At 5 the notices arrive too late for the cyclist. The last two batches run from 5 to 9.

The 22-call policy gets both coordinates in time here. If durations are predictable, a single scheduled check at 4 could do the same for less work. In a real service, measure how long signals take and what a refusal costs. A refusal here guarantees nothing started. If a call simply times out, check what happened before repeating work that could have taken effect.

## Optional · Would a rate limit do?

**Allow one start per second.** With one-second jobs a single place can keep up. With four-second batches starting at 0 and 1, the rule allows a third start at 2 while both places are occupied. A **rate limit** controls starts over time. A **concurrency limit** controls how many jobs can still be running.

## Optional · The map needs to go live two seconds sooner

Move the map deadline to second 8. Could a better order still deliver everything? The four batches need sixteen seconds of work. Two places supply exactly sixteen by second 8. The cyclist needs two more. Start one batch and one coordinate at 4 and you miss both promises. The map is a batch short and the cyclist has only one end of the route.

Before promising that earlier map update, I’d look for a way to shrink the batches or run some elsewhere. If both deadlines are already promised, tell the affected callers what slipped and when to expect a result. Clearing the waiting list won’t get the cyclist a route.

---

*Sources.* The [producer simulation](../../../research/extensions/performance.md#admission-and-backpressure) supplies the schedules adapted for the fictional route planner, including the delayed signal. The [AWS and Google accounts](../../../research/extensions/performance.md#reading-notes) describe queue measurements and retries in other settings. They give no estimate of the cost of refusing these calls.

[Performance and Scalability](README.md) · [Full sequence · Vertical and horizontal scaling →](vertical-and-horizontal-scaling.md)
