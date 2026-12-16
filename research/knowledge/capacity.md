# What does one more job displace?

The processors are less busy and requests are failing. Should we shrink the fleet? During [Slack's January 2021 incident](../investigations/capacity.md#a-decision-with-incomplete-information), network trouble kept threads occupied waiting for replies while processor use fell. Scaling on CPU initially removed capacity. Responders stopped the reductions. Trying to provision more machines also depended on the impaired network. Counting requested machines as ready would have hidden the problem a second time.

A useful unit is **time holding a scarce resource**. Over a ten-second interval, a worker held for four seconds contributes four worker-seconds even if it computes for only a millisecond. Add up each hold inside the interval, including unfinished ones. Divide by ten to get the average number occupied. Waiting in a queue consumes no worker unless something has already taken one on the caller's behalf.

Suppose a call holds one worker for 400 milliseconds. Twenty workers can finish at most 50 such calls per second over a sustained interval. With 100 new calls due each second the extra 50 have to wait, disappear or be prevented somewhere. A caller giving up helps only if [the operation lets go](lifetime.md). An extra worker helps only if it can get through the next dependency.

## Reconstruct the demand before sizing the cure

A [constructed comparison](../investigations/measurement.md#transfer-test--a-generator-that-waits-for-replies) pits a reliable four-millisecond service against one that takes a millisecond but stops for the first second of a ten-second run. One server runs jobs in arrival order. Include all jobs due from time zero up to but excluding 10,000 milliseconds and follow them through completion. The promise is 99% finished within 100 milliseconds of becoming due.

A machine that needs the previous answer and nine milliseconds of preparation before making more work issues 900 jobs on the second service, with one late result. It gets 770 on the first. Both pass. If a job instead comes due every ten milliseconds on an external clock, the fast service misses 101 deadlines out of 1,000. Its first job takes 1,001 milliseconds from due time and each successive queued job recovers nine milliseconds. Job 100, counting from zero, still takes 101. The four-millisecond service passes easily.

A fixed number of workers draining an external queue can look exactly like the first machine from inside the server. Find the independent record of when work became due. Otherwise the generator may silently erase the demand the design needs to survive. No correction to recorded latencies recreates the contention that never happened.

## The cost of lending an idle place

Take [two places and four jobs](../investigations/capacity.md#the-marginal-job-worked-through). Two reports are ready at second zero, take six seconds and are due at ten. Two interactive jobs arrive at one, take two seconds and are due at five. Each holds a place until done. Both interactive results are promised. There is no other cost.

| Choice | Reports finish | Interactive jobs finish | Consequence |
|---|---|---|---|
| Start both reports now | 6, 6 | 8, 8 | Priority at dequeue arrives too late. |
| Start one report now and the second at 3 after one short job | 6, 9 | 3, 8 | One timely result is still missing. |
| Limit reports to one at a time | 6, 12 | 3, 5 | The second report user pays. |
| Expect the burst, wait for it and start both reports at 3 | 9, 9 | 3, 3 | Everyone wins if the forecast holds. |

If the burst instead reliably arrives at six with the same four seconds of slack, starting both reports now wins. A standing reservation can leave a report late for no benefit. If the burst time is unknown, lending out a protected place requires enough time to reclaim it. Pausing a local computation can release its processor. Pausing a caller while a remote job keeps running can reserve nothing downstream. The [schedule review](../review/capacity.md#one-more-feasible-trade) tests the middle choice as well as both extremes.

## A job that needs everyone else to leave

In SQLite's write-ahead log, readers may need old data to keep a consistent view. Change a counter in the log. Have reader B read the newer value before A releases its old view, then C read the next change before B releases, and keep alternating. Attempt passive checkpoints while those views overlap. Every reader can finish promptly while maintenance keeps missing its opportunity. In the [review run](../review/capacity.md#why-an-apparently-successful-checkpoint-need-not-give-maintenance-a-turn), even copying all current log frames could leave restart busy. Reusing the beginning and returning file space by truncation are also different outcomes.

A spare worker cannot create a gap between readers. If ordinary maintenance keeps up, imposing a pause wastes availability. First consider a [coordinated RESTART](../investigations/capacity.md#a-resource-that-needs-a-turn-with-no-conflicting-users). It can hold writers and let old log readers drain while newer readers use the fully copied main file. Check for busy returns and measure the wait. If a reader-free interval is required, one sufficient approach is to close entry across every client, account for work already inside, drain conflicting readers and writers and give maintenance a protected turn. Bound release, scheduling and maintenance time, then price the queue on reopening. A bypassing process or a reader waiting for work behind the gate defeats the argument. Splitting a long report into shorter reads can give a gap at the price of [losing one consistent view](freshness.md#locate-the-old-answer).

## A shrinking queue may already be too late

For comparable independent jobs with sustained completion rate `μ` and new demand `λ`, finishing an old backlog `B` while keeping up requires `μt = B + λt`. Only the spare rate `μ − λ` drains it. Count distinct required outcomes. Dropping expired jobs improves queue length while making delivery impossible.

In the [partner replay example](../investigations/recovery.md#can-the-backlog-finish-before-it-expires), assume five attempts per four completions in every prefix of each class, ignoring rounding. No earlier attempt has paid for part of this work. At 20 attempts a second, at most 9,600 completions fit in ten minutes. Even allowing live arrivals at 12 per second a minute of slack, 6,480 live deliveries fall due. That leaves at most 3,120 for 4,800 urgent old deliveries. An average retry cost alone wouldn't prove this bound for the early jobs. At a verified 30 attempts per second, reserving 12 completions per second for live work leaves 12 for replay. The urgent group takes 400 seconds and all 18,000 old items take 1,500, assuming immediate retries and no ramp cost. Delayed retries or a ramp require a new schedule. [Review assumptions](../review/histories.md#recovery).

Before buying machines, find the last place a decision can still protect the needed resource. Check the oldest pending obligation in each group, including maintenance. If the bounds fail, reduce work, secure genuinely independent capacity or negotiate what can wait **before** accepting it. [Already accepted work](return.md#which-debts-survive-a-correct-restore) needs a disposition even when service looks healthy again.

[Knowledge base](README.md) · [Capacity investigation](../investigations/capacity.md) · [Experimental checks](../review/capacity.md)
