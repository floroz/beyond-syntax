# Which failures can an operator still prevent?

16 December 2026 · [Evidence register](README.md) · [Earlier review of measurement](../review/observation.md) · [Earlier review of recovery and migration](../review/histories.md)

A customer asks for a room, waits for a decision and may still need a payment or notification settled after leaving. The four comparisons below use independent, invented workloads for a small reservation service. Field accounts and documented mechanisms have named sources. The numbers in the tables come from controlled schedules and Python replays. They estimate neither traffic frequencies nor the value of losing a booking.

## Service levels and monitoring

**What people do.** Google deliberately delayed search results by 100–400 ms. Searches per user fell by 0.2–0.6% over four or six weeks. The group exposed to 400 ms for six weeks still searched 0.21% less on average over the next five weeks [Search]. Krishnan and Sitaraman found little abandonment in the first two seconds of video startup, then a marked rise. Tolerance varied with video length and connection type. A viewer who got a quick start reveals little about how long they would have waited [Video]. One study measures repeat use, the other observes departures. Neither identifies a patience threshold for someone who risks losing a room or paying twice.

**Proposed promise.** Start one clock per valid customer intent at submit. Count the first correct, visible, definitive decision by the deadline, including an accurate “already taken.” Count a miss if the deadline passes with only an overload refusal, an unresolved required payment or no delivered reply. Track a missing observation separately from a known delivery failure. A promise specifically to complete purchases would require a separate eligible population and evidence of the charge and reservation. A visible decision alone cannot establish either. Correlate retries to the original intent and retain per-attempt load separately.

**Controlled ledger.** One attempt each from 100 distinct customers. For every admitted request the handler produces a correct result within 400 ms and the edge sends it within 500 ms. Times below include the client. Assume independently known delivery or loss for every row.

| What happened | Customers | Handler successes | Edge successes | Visible by 1 s | Visible by 2 s |
|---|---:|---:|---:|---:|---:|
| Confirmed at 0.6 s | 80 | 80 | 80 | 80 | 80 |
| Room genuinely taken, shown at 0.6 s | 5 | 5 | 5 | 5 | 5 |
| Confirmation drawn at 1.6 s | 5 | 5 | 5 | 0 | 5 |
| Reply lost after edge send | 3 | 3 | 3 | 0 | 0 |
| Edge refused for lack of capacity | 4 | — | 0 | 0 | 0 |
| Attempt failed before reaching edge | 3 | — | — | 0 | 0 |
| **Good / observed** | **100** | **93/93** | **93/97** | **85/100** | **90/100** |

The handler measures admitted work. The edge includes four people turned away but misses three who never reached it. Relaxing the visible deadline recovers five counted successes without changing a single experience. If two refused customers retry and get confirmation at 1.8 s, the two-second score becomes 92/100. The edge sees 95/99 successful attempts. Restarting a one-second clock on the second attempt could call those customers timely despite their original wait.

**Window test.** At 100 intents a day, put seven misses on Sunday night and seven on Monday morning across a calendar-week boundary. Other days are perfect. Each fixed week meets an illustrative 99% objective at 693/700. A rolling seven days containing both bursts scores 686/700, or 98%. The two bad days separately score 93%. With ten misses among ten night requests and 990 perfect daytime requests, the pooled 99% conceals a completely failed night. Keep a count beside every fraction. An empty interval supplies no customer verdict. Fixed periods suit contractual reporting, rolling periods expose recent clusters and a short view by cohort reveals who bore them [Objectives].

**Decision and missing observations.** Keep the edge series for fast operational diagnosis. Use the intent series for the stated promise where its coverage is known. A tab closed before the final beacon and an instrumentation failure can both erase the last observation. In the example, if only the 90 visible decisions have client evidence and the other ten outcomes are unknown, the two-second score is bounded by 90–100% given 100 known starts. If starts themselves disappear, even that denominator needs independent checks. Join start, display, retry, cancellation, hold expiry and subsequent completion by intent. Check departures and later visits by device, path and urgency, including censored waits. Estimate the effect of speeding up a path with a controlled comparison where feasible. Urgent customers may both wait longer and retry more. Select the deadline, acceptable loss and reporting period from that evidence and the actual obligation. Neither one second nor 99% has been validated here.

## Paging policy

**Field constraint.** On 2 July 2019 Cloudflare deployed a change at 13:42. An external functional test paged three minutes later. Other signals included traffic loss, errors and CPU exhaustion. Engineers identified the component at 14:00, disabled it at 14:07 and saw normal traffic and CPU by 14:09. Access to operational tools was itself impaired [Cloudflare]. The first signal and the time of effective intervention are different measurements. Google’s alerting guidance compares detection time, precision, recall and reset, including the problem of very few observations [Alerts]. Neither source supplies the response delay or trigger for a reservation service.

**Replay contract.** Six isolated ten-minute episodes begin with clear history. Minute 0 occupies time [0,1). A separate customer ledger counts missed decision deadlines in each minute without intervention. The saturation bit comes from a worker gauge at or above 90% occupancy. Neither series is inferred from the other. Assume ten intents per minute except in the two quiet cases. The lone case has one intent at minute 2. Quiet has one each at 0, 4 and 8. No other attempts occur there. A zero in those cases can mean no demand.

| Episode | Saturation bits | Misses per minute | Total misses | What an operator cannot initially know |
|---|---|---|---:|---|
| Busy | `1100000000` | `0000000000` | 0 | The burst drains on time |
| Lone | `0000000000` | `0010000000` | 1 | No further demand arrives |
| Brief | `1110000000` | `4440000000` | 12 | The service clears at time 3 |
| Local | `1111111100` | `0044444400` | 24 | Backlog buys two warning minutes |
| Remote | `0000000000` | `2222220000` | 12 | The problem bypasses local workers |
| Quiet | `0000000000` | `1000100010` | 3 | The same fault persists between attempts |

Define an incident for retrospective scoring as at least three baseline misses in one episode. Four qualify. This severity choice is independent of the alarms. A single high-value payment might instead qualify alone. The evaluator only sees completed minutes. A page at time `p` enables a safe alternative route at `p + 2` after acknowledgment, diagnosis and action. A ticket at `p` works at `p + 6`. Assume that route prevents every subsequent miss in the episode and leaves previous outcomes unchanged. These are optimistic, invented bounds. The replay credits no partial minute. Suppress further notifications for the episode.

**Computed comparison.** Times in the second column follow the six rows above. A dash means no notification. “Unpaged” counts qualifying incidents with no page. “Too late” counts qualifying incidents paged but with no deadline saved. A needless page saves nothing under this particular remedy, including such late pages. These categories overlap. Investigating later creates five tickets and zero pages.

| Rule | First notifications | Pages | Needless pages | Unpaged / too late | Misses saved / remaining |
|---|---|---:|---:|---:|---:|
| First saturated minute | 1, –, 1, 1, –, – | 3 | 2 | 2 / 1 | 20 / 32 |
| Three consecutive saturated minutes | –, –, 3, 3, –, – | 2 | 1 | 2 / 1 | 12 / 40 |
| First customer miss | –, 3, 1, 3, 1, 1 | 5 | 2 | 0 / 1 | 20 / 32 |
| Two consecutive minutes with misses | –, –, 2, 4, 2, – | 3 | 1 | 1 / 1 | 12 / 40 |
| Two misses in the last five minutes | –, –, 1, 3, 1, 5 | 4 | 1 | 0 / 1 | 19 / 33 |
| Ticket on first miss | –, 3, 1, 3, 1, 1 | 0 | 0 | 4 / 0 | 1 / 51 |
| Wait for recovery | –, –, –, –, –, – | 0 | 0 | 4 / 0 | 0 / 52 |

**Where the 20 come from.** Saturation warns at 1 in Local, so only minute 2 loses four decisions. A customer page there arrives at 3 and saves minutes 5–7, or 12 decisions. It also saves six Remote and two Quiet decisions. Both policies save 20, distributed very differently. Taking the first of either signal would save 28, the ceiling for rules waiting for saturation or a missed decision in the current episode. It would page in all six episodes, three times without preventing a miss. Brief accounts for 12 unavoidable misses under that restriction even with perfect diagnosis after two minutes. The ticket only reaches Quiet before its last miss.

**How the choice reverses.** Two misses in five minutes spares the Lone page and gives up one Quiet deadline versus the first customer miss. Consecutive bad minutes never occur in Quiet. Requiring persistence also delays action during a severe failure. Change only page-to-effect time from two minutes to one and first customer harm saves 30 versus 28 for first saturation. At four minutes the same comparison is 7 versus 12. A working early warning becomes more valuable as action slows. A page that cannot change an imminent deadline might still be necessary to stop further charges or communicate with customers. Those benefits are outside this score.

**Decision.** Page on a verified early capacity signal when the measured lead time and intervention justify its interruptions. Keep an independent customer signal for failures that leave workers idle. At low volume, one consequential failure can justify a page. Otherwise a ticket, a count over a longer interval or an independent probe may be cheaper. A probe that never exercises payment cannot establish payment health. Track missing telemetry separately. Test the actual rules with timestamped failures, healthy bursts, acknowledgments, successful mitigations, repeated pages, handoffs and recovery times. Equal weighting of these six episodes, perfect detection, a single effective action, instant telemetry and suppression until a known episode boundary are conveniences. Production precision, reset behavior and time to resolve tickets remain unknown.

## Failure isolation

**Mechanisms and disagreement.** Netflix describes rejecting work at a full dependency pool and, separately, opening a circuit after observed failures, then allowing one trial call after a wait [Hystrix]. A concurrency limit bounds the work still occupying the caller. A breaker can suppress the next wave of attempts after that work releases. Amazon describes the cost of switching between operating modes and the possibility of slower recovery. Its local retry allowance limits repeated attempts [Retries]. It cannot by itself cap a rush of distinct first attempts. These accounts provide mechanisms and operating experience, without a matched comparison for payments.

**Matched model.** Four slots serve twelve ticks. Each tick brings two one-tick availability reads and first attempts for four distinct payments, reduced to two at ticks 2–4 inclusive. Payments get first use of free slots. Reads have to finish in that tick to count. Nothing queues or retries. That gives 24 reads and 42 payments. A cap admits at most two payments in flight. Without the cap all four slots can be used. Local refusals occur before sending anything. The simplified breaker opens after the first timed-out batch, waits two more ticks and allows one real payment as a probe. While awaiting the probe result it allows no others. A success restores normal admissions next tick. A failed probe repeats the wait.

The provider can handle zero starts per tick until tick 4, two per tick through 7 and four thereafter. If an admitted batch exceeds that tick's capacity, **all** its payments hang for two ticks and then release their slots with unknown settlement. Otherwise all succeed in one tick. A renewed overload is an oversized batch when capacity is positive. This sharp collapse is an assumption. With a provider that immediately refuses just the excess, holding time and unknown outcomes would differ.

| Policy | Timely reads / 24 | Refused before send | Payment confirmed | Unknown after send | Renewed overload ticks |
|---|---:|---:|---:|---:|---|
| Cap of two | 24 | 22 | 16 | 4 | None |
| Breaker only | 12 | 24 | 10 | 8 | 5 |
| Both | 24 | 25 | 15 | 2 | None |

**What the probe established.** At tick 0 the breaker alone lets four payments occupy every slot through tick 1. Its first failure signal arrives at 2. At 4 one payment succeeds. At 5 the full returning batch of four exceeds capacity two. Four more settlements become uncertain and reads lose two more ticks. The next probe succeeds at 9. Even healthy payment batches at 10 and 11 displace both reads each tick. The cap alone sends two more payments into the original stall at 2 but can exploit both restored places at 4. With both controls the second stalled batch is avoided at the cost of three more refusals overall and one fewer confirmed payment than with the cap alone.

**Counterexamples.** Restore only one payment per tick at 4. The cap alone overloads at 4 and 6. Both controls together still overload at 5, confirming six payments in all versus eight for the cap alone. Now instead delay the return of capacity two until tick 6. The failed probe at 4 holds the combined policy closed to normal traffic through tick 8. It confirms seven versus twelve for the cap alone, leaving three unknown versus six. A probe proves one call worked at one load. Try a slower increase when repeated overload is expensive, then measure the cost of underusing a recovered provider. Uncoordinated breakers on several instances can also probe simultaneously.

**Degraded operation.** Continue availability reads only when their data can support the advertised freshness. Do not promise that a displayed slot is held. A first attempt refused before sending can be reported as never dispatched. Refusing a retry says nothing about an earlier send. Record a durable intent reference before dispatch. A timed-out payment needs a visible pending outcome, a decision about expiring the hold and reconciliation with the provider before another charge. A late capture after release may require refund and notification. The unknown column counts investigations owed, not proven charges. Reserving read capacity has little value if those reads share a blocked database or all useful work requires payment. Measure actual cleanup, independent resource use, fallback correctness, provider concurrency across the fleet and whether a locally released slot leaves remote work running.

## Staged deployment

**Field constraint.** Cloudflare’s global change reached machines within seconds. Existing functional tests passed, while the costly execution path escaped those checks. The account explains why some changes needed rapid deployment and why the team proposed staging routine changes [Cloudflare]. Google discusses traffic mix and slow signals such as queue depth [Canaries]. AWS gives a mixed-version case in which two versions agree with themselves but disagree with each other [Rollback]. No account gives the exposure counts below.

**Controlled schedule.** Ten new customers per minute arrive in minutes 0–9. Direct release switches all at time 0. Staging sends customer 1 of every ten to the candidate through minute 2, then everyone from time 3 unless a signal has stopped expansion. A defect first exercised in minute `t` signals at `t + 1` for immediate operations or `t + 5` for a job run four minutes later. Stop further expansion at signal time. It takes one more minute to halt all new candidate traffic. Work already written still runs. Observe jobs through completion. No customer appears twice. Exposure counts customers routed to the candidate, harm counts those experiencing the specified failure even after a halt.

| Defect in a separate run | Direct exposed / harmed | Direct signal → halt | Staged exposed / harmed | Staged signal → halt |
|---|---:|---|---:|---|
| Every candidate request fails | 20 / 20 | 1 → 2 | 2 / 2 | 1 → 2 |
| Only customer 10 in minutes 1, 4, 5 and 8 uses the broken path | 30 / 1 | 2 → 3 | 33 / 2 | 5 → 6 |
| New receipt unreadable by the old checker while versions coexist | 100 / 0 | None | 2 / 2 | 1 → 2 |
| Each candidate writes a faulty delayed notification job | 60 / 60 | 5 → 6 | 33 / 33 | 5 → 6 |

**Why the quiet stage failed.** The first three staged customers never exercise the sparse path. Direct exposure catches minute 1. Staging reaches that path only at minute 4, then another customer hits it during the halt. Extending the same sample until time 6 still misses minutes 4 and 5, then catches minute 8 after expansion. That exposes 46 and harms one. A representative path test before expansion has a stronger claim than simply waiting. Under independent random assignment with probability 0.1, the chance of missing all of `n` eligible requests is `0.9**n`. With one eligible customer it is 90%. Fixed routing, sticky cohorts and repeated requests break that independence.

**When a fast switch wins.** For the mixed case, the checker stays old until promotion and sees each candidate receipt immediately. Direct release assumes an atomic switch of both parties with no in-flight old work. It avoids this particular mismatch. An old consumer reading a new record after rollback would invalidate that advantage. Deploy a reader accepting both formats first, verify the live and delayed consumers, then change writers. Staging alone cannot recover incompatible records.

**Outstanding harm.** For delayed jobs, only the first two minutes of writes have reached their due minute by halt at time 6. That leaves 40 direct jobs or 31 staged jobs still due to fail. Holding the sample through the first result and halting at 6 exposes six and ultimately harms six. A stop that also quarantines remaining jobs before execution could reduce harm to 20 or two respectively, while leaving those notifications owed. Verify the queue can identify candidate records, drain or repair them, and avoid sending twice. Without a failure, a three-minute stage defers a beneficial fix for 27 customers. The decision depends on urgency, path-specific coverage, signal delay, halt time, shared state and the ability to contain effects already in flight.

## Reproduction

The ledger and window calculations use the counts shown above. The following independent replays ran with Python 3.9.6. For the paging sensitivity check, substitute 1 or 4 for the page delay of 2. A missing notification leaves the full ten-minute trace unchanged.

### Paging replay

```python
episodes = [
    ("busy",  "1100000000", "0000000000"),
    ("lone",  "0000000000", "0010000000"),
    ("brief", "1110000000", "4440000000"),
    ("local", "1111111100", "0044444400"),
    ("remote","0000000000", "2222220000"),
    ("quiet", "0000000000", "1000100010"),
]
rules = {
    "busy": lambda s,m: s[-1] == "1",
    "busy3": lambda s,m: s.endswith("111"),
    "first": lambda s,m: m[-1] > 0,
    "twice": lambda s,m: len(m)>=2 and min(m[-2:])>0,
    "count": lambda s,m: sum(m[-5:])>=2,
    "later": lambda s,m: m[-1]>0,
    "wait": lambda s,m: False,
}
for name, test in rules.items():
    alarms, needless, missed, late, lost, saved = [], 0, 0, 0, 0, 0
    for case,s,row in episodes:
        m = list(map(int,row))
        p = next((t for t in range(1,11) if test(s[:t],m[:t])), None)
        alarms.append(p)
        effect = p + (6 if name=="later" else 2) if p else 10
        gain = sum(m[effect:])
        incident = sum(m)>=3
        page = p is not None and name!="later"
        needless += page and not gain
        missed += incident and not page
        late += incident and page and not gain
        lost += sum(m) - gain
        saved += gain
    print(name, alarms, needless, missed, late, lost, saved)
```

### Payment replay

Failed batches consume their entire admission allowance until timeout. A failed single probe occupies one slot and the breaker denies additional payments while it is outstanding. The code records the next probe time at dispatch for bookkeeping. No policy can use a failure to refuse other calls before its result would be known. The output ends with the admitted batch sizes in tick order.

```python
def run(cap, breaker, recover, partial):
    held = until = reopen = reads = refused = paid = unknown = 0
    overload, batches = [], []
    for t in range(12):
        probe = breaker and reopen != 0 and t >= reopen
        room = 4 - (held if t < until else 0)
        offers = 2 if 2 <= t <= 4 else 4
        n = min(room, offers, 0 if t < until or t < reopen else 1 if probe else cap)
        refused += offers - n
        reads += min(2, room - n)
        capacity = 0 if t < recover else partial if t < 8 else 4
        if n > capacity:
            if capacity:
                overload.append(t)
            unknown += n
            held, until = n, t + 2
            if breaker:
                reopen = until + 2
        elif n:
            paid += n
            reopen = 0
        batches.append(n)
    return reads, refused, paid, unknown, overload, batches
for r, k in [(4,2),(4,1),(6,2)]:
    for c,b in [(2,False),(4,True),(2,True)]:
        print(r,k,c,b,run(c,b,r,k))
```

### Release replay

Only the earliest result can halt the rollout. A signal scheduled for the future does not prevent an earlier promotion. The model counts eventual harms at dispatch because the assumed halt cannot cancel them.

```python
def rollout(kind, promote):
    exposed = affected = 0
    signal = halt = None
    for t in range(10):
        if halt is not None and t >= halt:
            break
        full = t >= promote and (signal is None or promote < signal)
        size = 10 if full else 1
        exposed += size
        failures = {"common": size, "rare": int(full and t in (1,4,5,8)),
                    "mixed": int(not full), "job": size}[kind]
        affected += failures
        if failures and signal is None:
            signal = t + 1 + (4 if kind == "job" else 0)
            halt = signal + 1
    return exposed, affected, signal, halt
for kind in ("common","rare","mixed","job"):
    print(kind, [rollout(kind,p) for p in (0,3,6)])
```

## Reading notes

All items accessed **2026-12-16**. These are original notes on the named portions of public HTML or PDF text. The underlying data, image-only figures and external references were not independently examined. No redistribution grant for repository copies of the consulted pages was verified. The paper has a limited copying notice as noted below. Links and notes are retained in place of third-party text. Workbook chapters refer to the online edition of *The Site Reliability Workbook*, without a revision date in the consulted passages.

- **[Search] Jake Brutlag, Google Web Search Infrastructure, [Speed Matters](https://research.google/blog/speed-matters/), 23 June 2009.** Paragraphs on injected server delay through the five-week follow-up. Google changed transmission timing and compared search counts over weeks. The reported decline grew from 0.44% in the first three weeks to 0.76% in the next three for the group with 400 ms added. A smaller difference persisted after the delay ended. The author interprets usage as satisfaction. The post does not track purchase abandonment or provide customer-level experiment records.
- **[Video] S. Shunmuga Krishnan and Ramesh K. Sitaraman, [Video Stream Quality Impacts Viewer Behavior: Inferring Causality Using Quasi-Experimental Designs](https://people.cs.umass.edu/~ramesh/Site/PUBLICATIONS_files/imc208-krishnan.pdf), ACM IMC, 14–16 November 2012.** Partial PDF text, abstract, §4.2, §5 around figures 10–12 and §5.1. The authors report 23 million views. For a chosen delay they compare earlier abandonments with viewers observed to wait at least that long, excluding earlier starts that reveal no such preference. Shorter content had higher abandonment at comparable delays. Pairing controls observed confounders but cannot guarantee removal of hidden differences. The roughly two-second bend is a descriptive result for that sample. The first-page ACM notice covers personal or classroom copying under conditions. General republication permission was not established.
- **[Objectives] Steven Thurgood and David Ferguson with Alex Hidalgo and Betsy Beyer, Google, [Implementing SLOs](https://sre.google/workbook/implementing-slos/), chapter 2.** “Moving from SLI Specification to SLI Implementation,” subsection on API and HTTP traffic, and “Choosing an Appropriate Time Window.” The example uses available load-balancer data closer to customers than application logs. A rolling interval carries recent harm across a month boundary. Complete weeks stabilize weekend representation. The example provides no estimate of missing client events in this service.
- **[Alerts] Steven Thurgood with Jess Frame, Anthony Lenton, Carmela Quinito, Anton Tolchanov and Nejc Trdin, Google, [Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/), chapter 5.** “Alerting Considerations,” tables 5-1 to 5-3, approach 6 and “Low-Traffic Services and Error Budget Alerting.” Requiring persistence can delay even severe incidents. A shorter second window checks for ongoing loss, while a longer one measures accumulated harm. A single failure can dominate a small denominator. The chapter evaluates significant budget consumption. The replay scores preventable customer misses with a separate action delay. Its five-minute count is a local comparator, not an implementation of the chapter’s burn-rate rules.
- **[Cloudflare] John Graham-Cumming, Cloudflare, [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/), 12 July 2019.** Partial article, “What happened,” the 13:42–14:09 timeline, deployment and test discussion, “What went wrong” items 5 and 7 and proposed change 5. An external check paged ahead of multiple symptoms. Operators needed further evidence and access to controls. A globally distributed rule consumed CPU even in a mode that did not block traffic. Functional test coverage and resource coverage differed. The report retains an emergency case for global action. It gives no matched staged run, no per-customer ledger and no basis for treating page time as restoration.
- **[Hystrix] Netflix, [How it Works](https://github.com/Netflix/Hystrix/wiki/How-it-Works), wiki revision displayed as edited by Matt Jacobs on 3 July 2017.** “Circuit Breaker” steps 1–5, “Isolation,” “Cost of Threads” and “Semaphores.” The implementation uses volume and error criteria, then a sleep interval and one trial. Separate pools can constrain occupancy. Netflix reports measuring the latency difference between parent and worker, including a 9 ms difference at the 99th percentile in its example. Such overhead can matter on fast paths. This historical implementation does not validate the simplified first-timeout trigger or batch response assumed here. A license for the wiki text was not independently established.
- **[Retries] Amazon Web Services, [Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/), 5 December 2019.** “Timeouts,” final deployment example, and “Retries and backoff,” discussion of load and token allowances. A timeout included establishing a secure connection, so some repeated calls succeeded on a different cost path. Amazon describes pacing retries when tokens are depleted and warns that circuit state changes can prolong recovery. The article does not compare the three admission policies on first attempts.
- **[Canaries] Alec Warner and Štěpán Davidovič with Alex Hidalgo, Betsy Beyer, Kyle Smith and Matt Duftler, Google, [Canarying Releases](https://sre.google/workbook/canarying-releases/), chapter 16.** “Canary Implementation,” particularly “Choosing a Canary Population and Duration,” items on volume, time of day and metrics. A sample must encounter relevant traffic and run long enough for the measured outcome to move. A queue can take longer to reveal trouble than immediate responses. The chapter gives no guarantee that a fixed traffic percentage covers a rare path.
- **[Rollback] Sandeep Pokkunuri, Amazon Web Services, [Ensuring rollback safety during deployments](https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/), 5 December 2019.** “Problems with protocol changes,” heartbeat example, “Two-phase deployment technique” and its precautions. An old peer can disconnect when a new one lengthens its heartbeat interval. Preparing readers before changing what writers emit separates compatibility from activation. This is a protocol example, not a measured incident rate or evidence that old reservation jobs have drained.
