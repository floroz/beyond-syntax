# Which differences could reach the observer?

Lead review of [checks](../investigations/checks.md), [measurement](../investigations/measurement.md) and [the foundations comparison](../investigations/comparison/foundations.md#checks--make-the-verifier-fail-for-a-specific-reason) · 15 December 2026

## Checks · Keep the two separate repairs

A missing fixture explains an empty application result. It cannot explain the runner accepting the fixture-free reduction against 42. The [forum transcript and check-in](#checks-sources) support the observed pass and the maintainer's intent. The mirror has distinct diagnostics in both tail directions. It does not identify the reporter's build or prove which paths the installed runner took.

**Independent run.** On CPython 3.9.6 with SQLite 3.54.0 I executed both the original `SELECT 0 a WHERE a` and `SELECT 42 WHERE 0`. Both returned zero rows. Dropping the predicate from the latter gave one 42. `SELECT NULL`, `SELECT 0` and `SELECT COUNT(*) WHERE 0` gave one null, one zero and one zero respectively. For comparison I generated tuples of lengths 0 to 3 with entries in {0,1,2}, independently of SQLite. For all 1,600 ordered pairs, tuple equality accepted 40, `all(x == y for x,y in zip(a,b))` accepted 244, equal lengths accepted 820 and the conjunction accepted 40. An extra final value passes the overlap check. Changing the first value fails it. A passing pair and a failing substitution alone would therefore miss the defect. These runs check SQL and the abstract comparison. No historical driver executable was available locally.

**What reverses the remedy.** If the question is lossless exchange, two wrong calendar interpretations can still agree. The openpyxl conversion in [C] effectively maps 59 and 60 to the same day and writes either back as 59. An exact integer round trip exposes the loss that a test over the resulting date cannot. If the promise is civil dates, reject the impossible one instead. Preserve an old binary's answers for compatibility and test promised semantics separately. B25 ch. 13's empty database illustrates why a nonempty independent fixture matters. The example alone cannot tell us whether the fixture was reached.

**Observer interference.** In Chen's case [H], suspension and a waiting collector are observable. The owner is conjectural. A third thread holding the lock could release it and let the collector resume the target. That rival fits both stacks but removes the necessary circular dependency. Preserve the caution about repeating an in-process capture and require independent ownership evidence before reporting that cycle as fact. A separate collector helps only if its path to resume can still run. The report does not establish a deployed fix.

### Checks sources

Read 15 December 2026, passages only. These are original notes on the limits of each source.

- Guillaume Huysmans and Richard Hipp, [sqllogictest row count mismatch](https://sqlite.org/forum/forumpost/115a6fedd9), 14–15 November 2024, first post through the verification transcript and linked repair. The missing setup and deliberate fixture-free discrepancy are distinct. Richard Hipp, [check-in c5ec0e8e41](https://sqlite.org/sqllogictest/info/c5ec0e8e41a8106c), 15 November 2024, comment and change list. Identifies a count fix and files, without pinning the failing executable.
- SQLite project, [driver in Greg Rahn’s mirror](https://raw.githubusercontent.com/gregrahn/sqllogictest/master/src/sqllogictest.c), moving master, lines 630–659 at access. The literal branch requires two end checks after paired comparisons. Hash verification follows a separate branch. This is corroboration of code shape only.
- **C** openpyxl contributors, [openpyxl.utils.datetime](https://openpyxl.readthedocs.io/en/3.1.1/_modules/openpyxl/utils/datetime.html), 3.1.1, 2023, `to_excel` day adjustment and `from_excel` final conversion. Inclusive 60 on writing versus exclusive 60 on reading causes the collision under the Windows epoch. No workbook was opened.
- **H** Raymond Chen, Microsoft, [The case of the UI thread that hung in a kernel call](https://devblogs.microsoft.com/oldnewthing/20250411-00/?p=111066), 11 April 2025, two stacks, proposed owner and asynchronous suspension discussion. Suspend count one and a contended lock in the watchdog are shown. The author's language about the owner and exception is speculative.
- **B25** Andrew Trenk and Dillon Bly, [Test Doubles](https://abseil.io/resources/swe-book/html/ch13.html), *Software Engineering at Google* (2020), ch. 13, fidelity paragraphs before Test Doubles at Google. A database substitute ignoring writes motivates an independent check against the real implementation. The example supplies no general rule to replace all substitutes.

## Measurement · Keep the warning, condition the rollout

**MSN.** The 49.8% concerns people left in analysis [M1–M3]. A 50% target is compatible with several paths to that share. Concentrated exclusions in the new design are the authors' explanation. I would accept the sign reversal as reported, withhold an estimate of size, and still demand evidence that tuning did not merely reclassify automation. Replay both rules against the same captured events and label both retained and removed cases independently of the result. A new experiment with fixed rules may be essential if the original actions were never recorded, as the Skype contrast illustrates [S]. The strongest case for staying with 12 cards is a real burden from extra choices that persists on independently observed outcomes. The strongest reason to expand is a robust gain on the original roster at costs and spillovers acceptable to the next group. Even complete observation at half deployment cannot rule out a capacity threshold crossed at full rollout.

**Arithmetic.** Recomputed the invented 9,920/19,920 as 49.7992% and the before/after means as 0.989919 and 1.022. Exactly 180 additional clicks would tie. A reversal requires at least 181. Enumerating all 121 possible pairs of hidden success *counts* in the separate binary example yielded every whole-point contrast from −6 to +14. These are feasible completions with no implied probabilities. No real MSN count or statistical significance follows. Jaspan's immediate post-process survey [J] has an analogous entry restriction. It cannot determine the missing people's answers, even with a perfectly accurate account of completers.

**Transfer.** I simulated the four schedules below independently. `free` starts at the end of the initial stall. Each job enters at its due time and starts once the server is available. The cohort includes starts due before 10,000 ms and follows them to completion, including A's last closed job finishing at 10,001. Counts are not all completions within a ten-second window.

```python
from math import ceil
for closed in (True, False):
    for free, work in [(0, 4), (1000, 1)]:
        due, latency = 0, []
        while due < 10000:
            free = max(free, due) + work
            latency.append(free - due)
            due = free + 9 if closed else due + 10
        print(len(latency), sum(t > 100 for t in latency),
              sorted(latency)[ceil(.99 * len(latency)) - 1])
```

For (jobs, late, p99 ms), closed A gave (770, 0, 4), closed B (900, 1, 1), clock A (1,000, 0, 4) and clock B (1,000, 101, 911). Preserve both decisions. A fixed issue rate can invent impossible follow-ups. A waiting generator can suppress independently due jobs. Real independent visits followed by dependent actions may require both mechanisms [O]. No synthetic trace prescribes the traffic mix.

### Measurement sources

Selected primary passages read 15 December 2026. The MSN reports overlap in subject and authorship. None supplies the missing raw data.

- **M1** Ronny Kohavi, Microsoft, [Online Controlled Experiments](https://www.exp-platform.com/Documents/2016-12OnlineControlledExperimentsYahooTechPulseNR.pdf), 6 December 2016, slides 27–28. Twelve versus sixteen slides, clicks and page views, 49.8% versus 50% and the reported reversal. No wrong-exclusion count.
- **M2** Pavel Dmitriev and colleagues, [A Dirty Dozen](https://www.microsoft.com/en-us/research/wp-content/uploads/2020/08/2017-08-KDDMetricInterpretationPitfalls.pdf), KDD 2017, PDF p. 7, paragraph on distinct actions. The classifier used a signal that could change with the intervention. Its threshold and independently validated labels are unavailable.
- **M3** Aleksander Fabijan and colleagues, [Diagnosing Sample Ratio Mismatch in Online Controlled Experiments](https://exp-platform.com/Documents/2019_KDDFabijanGupchupFuptaOmhoverVermeerDmitriev.pdf), KDD 2019, opening MSN case and PDF p. 6 return to the rotating cards. The authors locate the shortfall in analysis and report a shipping decision after correction. No subsequent population effect established.
- **S** Jayant Gupchup and colleagues, [Trustworthy Experimentation Under Telemetry Loss](https://arxiv.org/pdf/1903.12470), CIKM 2018, PDF p. 1, Skype example. The apparent 8% gain coincided with selective failure to submit poor ratings. The rerun showed no statistically detected difference. A 13% telemetry-loss difference is reported without a usable missing outcome roster here.
- **J** Ciera Jaspan, [Measuring Engineering Productivity](https://abseil.io/resources/swe-book/html/ch07.html), *Software Engineering at Google* (2020), ch. 7, readability survey discussion immediately before the metrics table. Respondents were surveyed after completion. The author acknowledges recency and sampling issues. This motivates a coverage question, without establishing an actual adverse effect.
- **O** Bianca Schroeder, Adam Wierman and Mor Harchol-Balter, [Open Versus Closed](https://static.usenix.org/events/nsdi06/tech/full_papers/schroeder/schroeder_html/index.html), NSDI 2006, Fig. 1, §2 and implementation paragraphs in §4.1. An outside arrival process and completion-driven follow-ups can coexist. The paper compares mean response under controlled load. The fixed outage and percentile contract above are independent examples.
