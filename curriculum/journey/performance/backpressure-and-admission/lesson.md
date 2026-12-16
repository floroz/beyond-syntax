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

At second 0 the planner starts two batches. By second 1 it has four jobs waiting. At second 4 both batches finish. The planner learns of a free place instantly and sending takes no time.

**Pick two jobs to send at second 4. Can you deliver the route and the whole map?** Subtract each job’s duration from its deadline to find its last possible start. Track how long the last batch waits from its original arrival.

<details>
<summary>Interactive experience · Choose the next two jobs at second four</summary>

Pause at second 4. On the planner’s side show four job cards with arrival, duration and deadline. Across the boundary show two completed batches, two empty places and an empty service queue. Let the reader count backwards from each deadline to mark its last start, then send any pair. When a place opens, offer the remaining eligible jobs. Move expired cards to a visible follow-up list with their original arrival times.

Step through starts and finishes. Fill each end of the route only when its coordinate returns. Count completed shop batches separately. Select a batch to compare the wait on each side of the boundary. Keep the two clocks and the dispatch history readable at every step. Replay the invented schedule locally in the browser, with no delay for choosing a card. Reset to second 4 to try another pair.

</details>

## What did the cyclist get?

Sending one coordinate and one batch looks like a fair split. The first coordinate comes back at 5. Even the place it frees can’t help the other address, which needed to start at 4. The last batch takes that place from 5 to 9. The cyclist has a pin on the map and nowhere to go.

Oldest first sends both batches. They finish at 8 and both coordinates expire. Send the two coordinates together instead and the cyclist has a route at 5. The final batches then run from 5 to 9, with a second to spare.

Follow either of those last batches back to its arrival at zero. The planner held it for **five seconds**. The address service recorded zero seconds of queueing. It can start everything it accepts immediately because the planner keeps the waiting list.

## What if we keep trying?

The rule about what the service lets in is **admission control**. Here it caps the number of jobs running together at two. When the planner uses signals about free places to slow its sending, that feedback is **backpressure**. We can change how often we send without changing who goes first.

Start over with earliest deadlines first. The planner knows both places are free at zero. It can try every pending job once a second from arrival through its last possible start, or send only when it knows a place is free. At each tick, release completions before attempts. Refusals take no time and guarantee the job never started.

**Choose a send rule. How many calls buy you a route and a complete map?** Mark attempts beside each job at seconds 0 through 5.

Now delay free-place notices by a second. Callers still get results as soon as jobs finish. Under the notice rule, the planner can make one instant check for vacancies instead of waiting for word. **When would you spend that check?** Cross out any later notices for vacancies you’ve already counted. Follow the last batch through to its deadline.

<details>
<summary>Interactive experience · Watch a vacancy notice arrive</summary>

Start an independent replay at zero, with the six jobs in arrival order and a row for each second. Choose periodic attempts or free-place notices. For each tick, reveal completions, notices received, attempts and replies in order. Separate refusals from starts in the running totals and align both schedules by job ID.

Delay notices by one second. In the notice run let the reader mark a second for the check or skip it. Check after releases and notices, before attempts. Each newly discovered vacancy allows one submission. Count the check separately and ignore later notices for releases the check already covered. Compare actual vacancies with the planner’s last known count at second 4. Follow both the route and the map through their deadlines. Use the fixed local job calendar above. Keep the tick record available for stepping backwards and reset each comparison to zero.

</details>

## Six starts, two very different bills

The first two batches get in immediately. Under periodic attempts the other two try at 0, 1, 2, 3, 4 and 5. Each address tries at 1, 2, 3 and 4. That’s **2 + 12 + 8 = 22** calls.

| Second | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| Starts | 2 | 0 | 0 | 0 | 2 | 2 |
| Refusals | 2 | 4 | 4 | 4 | 2 | 0 |

Instant notices buy exactly the same six starts in six calls. All sixteen refusals disappear. If we’d kept sending the oldest jobs first, even a call every second would have failed to get the cyclist a route.

I’d wait for prompt signals and serve earlier deadlines first. That puts four pending jobs in the planner at the busiest point. Give that queue a limit. Keep the original arrival time and ID of each accepted job until you can account for its result or tell the caller it missed. If routes keep jumping the queue, the age of the oldest shop batch will tell you when the map is in trouble.

Delay the notices by a second and at 4 the planner still believes both places are occupied. At 5 the notices arrive too late for the cyclist. The last two batches run from 5 to 9.

The 22-call policy gets both coordinates in time here. With predictable durations, check once at 4 and send both addresses immediately. Their notices arrive at 6, just in time to run the last batches from 6 to 10. That’s six submissions and one check. In a real service, measure how long signals take and what a refusal costs. If a call simply times out, check what happened before repeating work that could have taken effect.

## Optional · Would a rate limit do?

**Allow one start per second.** With one-second jobs a single place can keep up. With four-second batches starting at 0 and 1, the rule allows a third start at 2 while both places are occupied. A **rate limit** controls starts over time. A **concurrency limit** controls how many jobs can still be running.

## Optional · The map needs to go live two seconds sooner

Move the map deadline to second 8. Could a better order still deliver everything? The four batches need sixteen seconds of work. Two places supply exactly sixteen by second 8. The cyclist needs two more. Start one batch and one coordinate at 4 and you miss both promises. The map is a batch short and the cyclist has only one end of the route.

Before promising that earlier map update, I’d look for a way to shrink the batches or run some elsewhere. If both deadlines are already promised, tell the affected callers what slipped and when to expect a result. Clearing the waiting list won’t get the cyclist a route.

---

*Sources.* The [producer simulation](../../../../research/extensions/performance.md#admission-and-backpressure) supplies the schedules adapted for the fictional route planner, including the delayed signal. The [AWS and Google accounts](../../../../research/extensions/performance.md#reading-notes) describe queue measurements and retries in other settings. They give no estimate of the cost of refusing these calls.

[Performance and Scalability](../README.md) · [Full sequence · Vertical and horizontal scaling →](../vertical-and-horizontal-scaling/lesson.md)
