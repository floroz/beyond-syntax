# What would have made this result look wrong?

A database test passed after its setup data were accidentally omitted. A product experiment recorded interactions correctly yet removed some of the people most affected. In both cases repeating the run can make the answer look more convincing. What helps is an observation that the suspected failure **couldn't** also produce.

## What a passing comparison missed

A [2024 sqllogictest report](../investigations/checks.md#what-a-maintainer-could-know-on-14-november-2024) reduced a surprising pass to a query with no table at all. An equivalent challenge is `SELECT 42 WHERE 0` with expected output `[42]`. The database should return nothing. The verifier should fail. In the reconstructed comparison for literal values, the loop stopped when either sequence ran out. An empty result gave it zero pairs to disagree about.

Suppose a report must return ready jobs in order. Independently establish that jobs 7 and 12 are ready and 20 isn't. Keep the expected answer fixed at `[7,12]`. These small changes distinguish reassuring checks that otherwise look alike.

| Actual result | What it exposes |
|---|---|
| `[12]` | Even the broken comparator sees a first-pair mismatch. Omitting 7 tests a changed first pair. It leaves the missing tail untested. |
| `[7]` | A missing tail passes a comparison of the shared prefix. |
| `[7,12,12]` | Checking only for leftover expected values misses an extra actual value. A set hides the duplicate too. |
| `[7,13]` | A length check passes. |
| `[]` | Missing setup and a query that loses all rows can look identical. Inspect the inputs on the connection and snapshot actually used. |

Verify a failure reaches the build for the intended reason and an unchanged control passes. A complete comparator can still truthfully report equality if expected and actual answers came from the same empty setup. The [review](../review/observation.md#checks--keep-the-two-separate-repairs) checked SQL and bounded models. It lacked the original executable.

The right source of an expected answer depends on which mistake matters. A frozen output from last week's release can reveal a new regression while repeating a longstanding error. Sometimes the old behavior is precisely the obligation. For [Excel's 1900 date system](../investigations/checks.md#where-preserving-the-old-answer-wins), raw serial 60 represents a fictitious day. Lossless interchange must keep it distinct from 59. A civil-date import must confront its invalidity. Starting only with valid dates excludes the one input that distinguishes the two jobs.

## What the observation process removed

In the [MSN carousel accounts](../investigations/measurement.md#what-msn-could-decide-in-order), a 12-card version appeared to beat 16. The retained treatment share was 49.8% against an intended half. That discrepancy suggested investigation. Its direction alone couldn't identify the winner. A filter intended to remove bots used activity the change itself could increase. Highly engaged humans crossed the threshold disproportionately in treatment. The team reports the conclusion reversed after correction. The available records [cannot independently establish the size](../review/observation.md#measurement--keep-the-warning-condition-the-rollout).

Equal counts would have been weak reassurance. In a [constructed binary comparison](../investigations/measurement.md#equal-counts-opposite-decisions), assign 100 people to each version and observe 90 per group. Find 54 successes for the change and 50 for control. Give the ten unknowns on each side every possible binary outcome.

* Treatment has 54 to 64 successes. Control has 50 to 60.
* The realized difference ranges from `54 − 60 = −6` to `64 − 50 = +14` percentage points. Just five more missing successes in control than treatment would overturn the observed advantage.

This bounds completions of known records. It supplies no confidence interval, no causal estimate and no bound for an unknown number of people who never arrived. Follow original assignments through delivery, exposure, recorded actions, exclusions and the final denominator. Seek independent evidence on the missing cases before buying more observations through the same filter. A service trying to reach [families who never apply](access.md) needs an earlier sampling point altogether.

Even a complete experiment at half adoption can miss a shared capacity limit crossed only at full adoption. Vary exposure where the groups can be separated, account for spillovers and keep the ability to halt expansion. In a [load test](capacity.md#reconstruct-the-demand-before-sizing-the-cure), a generator waiting for each reply can erase scheduled work before it even exists in the run. There may be no missing records to put back. Reconstruct how demand arises.

## When another observation can hurt

A [desktop freeze report](../investigations/checks.md#a-sparse-report-where-checking-can-change-the-outcome) showed a kernel call in progress. The same dump showed the thread suspended, with a positive suspend count. A watchdog that periodically suspended the thread for inspection was blocked while acquiring a lock. A slow kernel call alone could not explain the outstanding suspension. If the target held the lock, the collector would be waiting for the thread it had prevented from running. The owner was never established. A third party could have held it.

Another in-process capture along the same path could create the failure. Prefer the existing dump and capture history first. A cooperative heartbeat may establish loss of progress without revealing the blocked stack. If that stack changes the repair, justify a collector with a resume path independent of resources the target can hold. A separate process can still share locks.

Stop when remaining explanations call for the same safe action, or when the cost of the next observation exceeds the consequence it could change. Keep the unresolved attribution visible. That stopping rule cannot license an irreversible action while a material alternative remains open. If the right evidence already exists but nobody can get a correction applied, [the next useful change may be who hears the dispute](authority.md#who-can-correct-the-result).

[Knowledge base](README.md) · [Checks](../investigations/checks.md) · [Measurement](../investigations/measurement.md) · [Observation review](../review/observation.md)
