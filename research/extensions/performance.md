# Which queue can the change relieve?

16 December 2026 · [Evidence register](README.md) · [Earlier capacity comparison](../investigations/capacity.md) · [Checking the arrival process](../investigations/measurement.md#transfer-test--a-generator-that-waits-for-replies)

A morning report and reservation confirmations can compete for an application worker, a database turn or permission to start at all. The decisions below use independent, invented workloads. Ticks are units of simulated time. The field accounts establish that the choices arise in practice. None supplies the timings, prices or outcome counts used here.

## Load balancing

**Field observations.** Babbel saw uneven CPU use while its account service spent time on I/O. Sequential assignment could keep feeding a busy target. After the team switched to least outstanding requests, latency looked better and scaling looked worse. An attack coincided with deployment. The team changed its scaling alarm and minimum fleet size before reporting a small p95 improvement [Babbel]. Rippling also adopted this policy after moving its Django backend into containers [Rippling]. Neither report separates the effect on jobs with different deadlines.

**Decision at dispatch.** Round robin cycles through eligible targets. The alternative picks the target with the fewest requests still in progress [AWS]. Neither knows the cost of the new job or how much service the older jobs still need. Choose between them with the same arrivals and eligible targets, then vary where progress is slow.

**Model.** A morning report arrives at tick 0 and must finish by 20. One confirmation arrives at each tick 1 through 12 and must finish within four ticks of its own arrival. Equality counts. Both application instances are healthy enough to stay eligible. Each has one first-in, first-out CPU. The report takes four local ticks and each confirmation one. A slows to three times those durations in two trials. B stays unchanged.

Each job releases the CPU and immediately queues for one shared database turn of either one or three ticks. The database serves in order of local completion, ties by original arrival. All jobs run to completion, even when late. Completions count before dispatch on the same tick. The router sees every assignment still awaiting a reply, including local and database waits. There are no retries, sticky sessions or costs for tracking counts. Round robin starts on A. On a tie the other policy uses whichever target round robin would have used for that arrival.

**Computed results.** Each cell gives timely confirmations out of 12, then the single report's finish time. Only one report misses its deadline.

| Local time on A | Database ticks | Round robin | Fewest active requests |
|---|---:|---|---|
| Normal | 1 | 11/12, report at 5 | 11/12, report at 5 |
| Triple | 1 | 6/12, report at 13 | 11/12, report at 13 |
| Normal | 3 | 1/12, report at 8 | 1/12, report at 8 |
| Triple | 3 | 1/12, report at 20 | 1/12, report **late at 23** |

**Why the results diverge.** With A slow and the database fast, both send the second confirmation to A at tick 2. B still has one reply outstanding and the report counts as only one job. That confirmation waits behind the report and finishes at 16. At tick 4, A has two outstanding jobs. B has one, the third confirmation, which has finished preparation but awaits its database reply at tick 5. Fewest-active sends all remaining arrivals to B. Round robin keeps adding to A's queue.

With both CPUs normal and the database slow, the first confirmation reaches the database at 2, finishing at 5. The database then stays busy through 41. Changing targets leaves the same single line of work. With **both** impairments the report reaches the database at 12 either way. Round robin puts five confirmations ahead of it. Fewest-active gets six there earlier. The extra three ticks push the report past 20 without saving another confirmation. A router can improve access to the next queue while making the wrong job wait there.

**Limits and reversal.** Starting on B instead shrinks the 6 versus 11 advantage to 5 versus 6. With both impairments and B first, both policies finish the report at 7 and miss all confirmations. Arrival order matters. Prefer the additional counting when local queues differ persistently and timely results improve across realistic starting phases. Round robin needs no completion feedback and ties the two normal-CPU trials here. Multiple routers with stale local counts, fast errors that make a faulty target look idle, or a worker held through database service all weaken the inference. Check actual stage timestamps, errors and deadlines by class before attributing a win to routing. No amount of balancing adds a database turn.

## Admission and backpressure

**Field evidence.** AWS IoT Core tracked first delivery attempts separately from retries because slow devices can make a healthy service look behind [Queue]. That clock starts at enqueue. If a producer slows its sends, work can wait before that clock even starts. Google describes how attempts can multiply against a saturated service [Retries]. Amazon also reports a competing case where retries sometimes succeeded after a new connection exceeded a short timeout [Timeouts].

**Matched burst.** Two nonpreemptive slots accept work immediately or refuse it before any side effect. There is no queue inside the service. Four reports arrive at 0, each needs four ticks and is due by 10. Two confirmations arrive at 1, each needs one tick and is due by 5. Completions free slots before attempts. Every producer knows the durations here. Stop waiting after the last feasible start, including a failed attempt at that instant. Count the maximum age of any unsent or refused job until it starts or is abandoned, always from its original arrival.

The immediate policy makes up to three attempts total in the arrival tick. Repeated retries make one attempt each tick per pending job. A paced producer holds pending jobs upstream and sends only against exact free-slot notifications. A single coordinator orders eligible jobs, oldest arrival first or earliest deadline first, with stable ties. Refusals and notifications take no simulated time.

| Policy | Attempts including first sends | Refusals | Oldest upstream wait | Timely reports | Timely confirmations |
|---|---:|---:|---:|---:|---:|
| Immediate retries | 14 | 12 | 0 | 2/4 | 0/2 |
| Repeated retries, oldest first | 20 | 16 | 4 | 4/4 | 0/2 |
| Paced, oldest first | 4 | 0 | 4 | 4/4 | 0/2 |
| Repeated retries, earliest deadline | 22 | 16 | 5 | 4/4 | 2/2 |
| Paced, earliest deadline | 6 | 0 | 5 | 4/4 | 2/2 |

**What changed.** The first two reports occupy both slots until 4. Immediate retries exhaust every remaining job's allowance before a release. With oldest first, two more reports start at 4 and finish at 8. Both confirmations age three ticks upstream and lose their last chance at 4. The repeated policy spends four attempts on reports at 0, four per tick at 1–3 and four at 4. Pacing saves 16 refusals with exactly the same lost work. It also requires storage for four waiting jobs at peak and a reliable way to return permits. Repeated retries retain those jobs in callers instead.

Earliest deadline gives both slots to confirmations at 4. They finish at 5 and the waiting reports run from 5 to 9. The oldest wait increases even though all results now count. Move the report deadline to **8** and that same choice forfeits two reports at 4 to save two confirmations. Oldest first still delivers four reports. Neither policy can meet all six tightened promises because the jobs need 18 slot-ticks and only 16 are available by 8.

**Boundary.** The counts isolate attempts from scheduling. They do not measure CPU saved by refusing less often, coordination delay or recovery after a lost permit. Independent clients may lack a common scheduler. A short, bounded retry can beat waiting if an independent target has room or a transient fault clears. For sustained excess, measure pending age and abandonment at the original producer, cap its backlog and count displaced work. A timeout after an uncertain write needs [a separate check of the effect](../investigations/uncertain.md) before repeating it.

## Vertical or horizontal growth

**Field observations.** Figma saw peak database CPU above 65% and thousands of connections. It enlarged the writer, added read replicas, separated new uses and introduced pooling. Some reads could not tolerate lag and writes still mattered [Figma]. Babbel instead had room to change application concurrency and scaling [Babbel]. Their results do not compare equal spends or equivalent durability. Adding application instances leaves the same writer responsible for every confirmation.

**Matched model.** Demand is 100 confirmations per second indefinitely, each with one database transaction. Acknowledgment requires durable flush on the writer and a separate synchronous standby. Assume the standby and network can sustain either writer, a durably flushed copy survives one host loss, and no acknowledgments proceed without both flushes. No failure occurs in the calculation. Recovery time and service during failover are untested.

Start with two application instances. An additional two invented cost units per hour buy either a larger single writer with double the original service rate or two more identical application instances at one unit each. All other costs stay fixed, including the already provisioned standby. The larger writer gets no extra connection allowance. These are assumptions about available offers and effective rates. Neither hardware scaling nor cloud prices were measured.

Allow 24 application connections after operational reserves. Pools of eight per instance can request 16 initially and **32** after expansion. Limit four pools to six each. Assume balanced traffic, one connection held for 0.05 seconds per completed job under the modeled steady flow, and enough independent work to overlap the stages. For N instances, per-instance rate A, pool size P, mean hold H seconds and durable writer rate D, the ceiling in jobs/s is `min(N × A, N × P / H, D)`. Each job spends one hold, so the pool bound follows by dividing connection-seconds available per second by seconds per job. The two pool ceilings are 320 and 480. Neither binds here.

| Workload under the same demand | Each application instance | Original writer | Original ceiling | Larger writer | Four instances |
|---|---:|---:|---:|---:|---:|
| More work in the database | 60/s | 60/s | 60/s | **120/s** | 60/s |
| More work in the application | 30/s | 120/s | 60/s | 60/s | **120/s** |

**Decision.** Both starting systems fall short by at least 40/s. Only the larger writer clears the first capacity test. Only the larger application fleet clears the second. Under perfectly even, work-conserving flow the winners can serve the offered 100/s, leaving 20/s spare. The ceilings alone cannot establish tail latency. At a 0.25-second hold the two pool ceilings fall to 64 and 96, ruling out **both** purchases at the target. During a rolling change even four pools of six leave no space inside the allowance for a fifth live pool.

**What would change the spend.** Measure application work separately from waiting, combined open and borrowed connections through release, and durable completions as concurrency rises. Check actual writer gains, skew, deployment overlap, resize interruption, standby catch-up, failover capacity and prices including any required standby upgrade. A lock serialized on one room could leave a larger host with the same service rate. A shared connection broker could absorb idle pool reservations but cannot free connections already in use. These mechanisms require their own observations.

## Reproduction

The following two independent simulations ran with Python 3.9.6. In the first, the arrival tick also identifies the job. The loop runs past the last local completion. Each database finish is booked only when the local work ends. The routing decision sees only whether a reply has arrived. In the second, jobs that cannot start in time leave pending work at their last opportunity. The scaling table is direct substitution in the displayed bound.

```python
def route(fewest, slow, db, first=0):
    cpu = [0, 0]
    target, waiting, done = [], [], {}
    free = 0
    for t in range(100):
        for i, end in enumerate(waiting):
            if end == t:
                free = max(t, free) + db
                done[i] = free
        if t >= 13:
            continue
        n = [sum(k == h and done.get(i, 100) > t
                 for i, k in enumerate(target)) for h in range(2)]
        rr = (first + t) % 2
        h = n.index(min(n)) if fewest and n[0] != n[1] else rr
        target.append(h)
        cost = (4 if t == 0 else 1) * (slow if h == 0 else 1)
        cpu[h] = max(cpu[h], t) + cost
        waiting.append(cpu[h])
    ages = [done[i] - i for i in range(13)]
    return ''.join('AB'[h] for h in target), ages[0], sum(a <= 4 for a in ages[1:])

for slow, db in [(1, 1), (3, 1), (1, 3), (3, 3)]:
    for first in (0, 1):
        print(slow, db, first, route(False, slow, db, first), route(True, slow, db, first))

def burst(mode, urgent, due):
    jobs = [(0, 4, due)] * 4 + [(1, 1, 5)] * 2
    pending, busy, served = [], [], []
    attempts = oldest = 0
    for t in range(due + 1):
        busy = [end for end in busy if end > t]
        pending.extend(i for i, job in enumerate(jobs) if job[0] == t)
        if urgent:
            pending.sort(key=lambda i: jobs[i][2])
        for i in pending.copy():
            arrival, cost, deadline = jobs[i]
            oldest = max(oldest, t - arrival)
            if len(busy) < 2:
                attempts += 1
                busy.append(t + cost)
                served.append(i)
                pending.remove(i)
            else:
                attempts += {"now": 3, "retry": 1, "pace": 0}[mode]
                if mode == "now" or t + cost == deadline:
                    pending.remove(i)
    return attempts, oldest, sum(i < 4 for i in served), sum(i >= 4 for i in served)

for due in (10, 8):
    for mode in ("now", "retry", "pace"):
        for urgent in (False, True):
            print(due, mode, urgent, burst(mode, urgent, due))
```

## Reading notes

All sources below were accessed on 2026-12-16 as public web text. Locators identify the portions used. Figures, underlying production traces and linked material were not independently examined. No permission to redistribute these articles was established. These are original notes with links, without local copies of the articles.

- **[Babbel] Leszek Zalewski, Babbel, [How to do more with fewer servers](https://www.babbel.com/en/magazine/how-to-do-more-with-fewer-servers), 27 May 2020.** Account and session infrastructure paragraphs, “Third attempt” from the CPU observations through its three results, and following web server changes. The team inferred uneven exposure to long I/O from CPU patterns. The deployment overlapped an attack. It changed CPU aggregation, alarm threshold and minimum capacity before summarizing p95. Later gains also involved concurrency changes. No matched per-request replay or class deadlines.
- **[Rippling] Senthil Velu Sundaram, Rippling, [10 Lessons: Containerizing our Django Backend](https://www.rippling.com/blog/10-lessons-containerizing-our-django-backend), updated 4 September 2024.** “A little history” and lesson 10, both paragraphs beneath the load balancer diagram. The author reports switching policies and uses a free third container to explain the choice. This example does not measure a change in errors. Lesson 1 separately reports restart errors.
- **[AWS] Amazon Web Services, [Application Load Balancer now supports Least Outstanding Requests algorithm for load balancing requests](https://aws.amazon.com/about-aws/whats-new/2019/11/application-load-balancer-now-supports-least-outstanding-requests-algorithm-for-load-balancing-requests/), 25 November 2019.** Second and third paragraphs contrast sequential distribution with selecting by outstanding count. This product announcement does not specify the tie rule used above or promise a deadline improvement.
- **[Queue] AWS Builder Center, [Avoiding insurmountable queue backlogs](https://builder.aws.com/content/3EuRcgkTP1MI0c7zM8W6HL3WIqA/avoiding-insurmountable-queue-backlogs), 5 December 2019.** “Measuring availability and latency,” especially the AWS IoT Core discussion of AgeOfFirstAttempt and AgeOfFirstSubscriberFirstAttempt. First-attempt age helps distinguish system delay from slow recipients. First subscriber timing still leaves the rest of the fanout to measure. Neither timestamp recovers work withheld before enqueue.
- **[Retries] Mike Ulrich, Google, [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/), Site Reliability Engineering, chapter 22, web edition.** “Retries,” numbered overload example and advice immediately following, plus “Missing deadlines.” The example starts with 10,100 calls/s against 10,000/s, then refusals generate more arrivals. Aggregate budgets, backoff with jitter and avoiding multiple retry layers address different mechanisms. The rates illustrate a scenario and do not estimate refusal cost.
- **[Timeouts] AWS Builder Center, [Timeouts, retries, and backoff with jitter](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter), 5 December 2019.** Final two paragraphs before “Retries and backoff” and its opening discussion of overload. The roughly 20 ms timer included establishing a secure connection after deployment. Reuse made subsequent attempts different. Preparing connections before serving addressed the cause. The account gives no rate of successful retries applicable to a full queue.
- **[Figma] Tim Liang, Figma, [The growing pains of database architecture](https://www.figma.com/blog/how-figma-scaled-to-multiple-databases/), 4 April 2023.** Opening account of 2020 pressures, four tactical changes and paragraph before “Exploring our options.” The move from r5.12xlarge to r5.24xlarge was one of several interventions. The extra year was an objective. The author reports progress and remaining write and freshness constraints, with no isolated doubling of throughput, matched application expansion or spending comparison.
