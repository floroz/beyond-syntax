# What does one admission displace?

Lead review of [capacity](../investigations/capacity.md), [operations, Capacity](../investigations/comparison/operations.md#capacity) and the [SQLite experiment](../investigations/sources/sqlite.md#who-must-leave-before-the-next-writer-can-reuse-the-log) · 15 December 2026

## One more feasible trade

**Amend the feasibility deduction.** Starting both reports at 0 does cost both interactive deadlines relative to keeping a slot. Once one report has started at 0, the choice is richer. Run the first interactive job from 1 to 3, start the second report at 3 and use the original report's place for the second interactive job at 6. Reports finish at 6 and 9, interactive jobs at 3 and 8. This loses just one interactive result. It still violates the stated two-result obligation. It matters if a different client can accept one timely result.

I enumerated integer starts through 12, allowing late work for **both** classes. For each of the four jobs mark a unit of occupancy for every integer from its start up to but excluding its finish. Discard schedules exceeding two units anywhere. Score reports with starts at most 4 and interactive jobs with starts between arrival and arrival + 2. Remove scores that can be improved in one count with no loss in the other. The remaining pairs (reports, interactive) were as follows.

| Interactive arrival | First report fixed at 0 | Both reports free to wait |
|---|---|---|
| 1 | (1, 2), (2, 1) | (2, 2) |
| 6 | (2, 2) | (2, 2) |

For this problem the missing (2, 2) with one report fixed at 0 follows even for continuous starts. The other place must serve both interactive jobs by 5 so it cannot start a six-second report by 4. With known arrival at 1, deferring both reports until 3 works. With unknown arrivals a standing reservation may be worth its cost. Prove the maximum time to reclaim **each** scarce resource, including a remote slot. An infinite train of protected work needs its own bound or an explicit admission rule for the displaced class.

## Why an apparently successful checkpoint need not give maintenance a turn

I reran the supplement's second block with CPython 3.9.6, SQLite 3.54.0, macOS arm64. The two snapshots read 1 and 2. I reproduced `(1,2,1)`, `(1,2,2)`, `(0,2,2)` for RESTART while releasing one holder at a time. Then I extended the run. Use the same three connections, table and initial TRUNCATE from the supplement. Substitute the following for the two loops over readers, keeping the final close.

```python
import os
def checkpoint(mode):
    result = w.execute(f"PRAGMA wal_checkpoint({mode})").fetchone()
    print(mode, result, os.stat(d + "/sample.db-wal").st_size)
old = None
for i, reader in enumerate([a,b] * 4, 1):
    w.execute("UPDATE counter SET n=n+1")
    reader.execute("BEGIN")
    assert reader.execute("SELECT n FROM counter").fetchone() == (i,)
    if old:
        assert old.execute("SELECT n FROM counter").fetchone() == (i-1,)
        checkpoint("PASSIVE")
        old.execute("COMMIT")
    old = reader
checkpoint("RESTART")
old.execute("COMMIT")
checkpoint("RESTART")
w.execute("UPDATE counter SET n=n+1")
checkpoint("PASSIVE")
checkpoint("TRUNCATE")
```

All seven passive results were `(0,n,n-1)` for n from 2 through 8. The log grew from 8,272 to 32,992 bytes in 4,120-byte steps. Both snapshots returned their expected values each time. The two restarts returned `(1,8,8)` and `(0,8,8)` with identical 32,992-byte lengths. After one update the next passive result was `(0,1,1)`, with 32,768 bytes still allocated by file length. TRUNCATE returned zeros and left a zero-length log. This is a finite schedule on one build with automatic checkpoints disabled. It establishes a persistent **one-frame difference during growth**, copying without permission to restart, and reuse without truncation. It gives no probability or maximum wait. If file length is the obligation, testing only the frame difference fails.

## Passages independently checked

All accessed 15 December 2026, limited to the following passages.

- Laura Nolan, Slack Engineering, [Slack’s Outage on January 4th 2021](https://slack.engineering/slacks-outage-on-january-4th-2021/), 1 February 2021, incident narrative through the 10:40 Pacific recovery. Separate automation replaced unhealthy instances while the CPU signal triggered reductions. Waiting workers then triggered an attempt to add 1,200 servers during 07:01–07:15. Incomplete provisioning consumed group allowance. Enough hosts by 09:15 restored degraded service while network trouble persisted. Keep the pause as an observed action, the proposed gate as a counterfactual and attempts separate from useful host arrivals. The report cannot estimate timely sends by class under another policy.
- Matt Welsh and David Culler, [Adaptive Overload Control for Busy Internet Servers](https://www.usenix.org/legacy/event/usits03/tech/full_papers/welsh/welsh.pdf), USITS 2003, §4.6, PDF p. 11, prose either side of Fig. 14. The 128 high-priority users join and leave during the other class's run. The overlapping comparison gives low-priority rejection up 32.4 percentage points and high-priority down 8.8. The two request denominators and original arrival process cannot be recovered from equal user counts.
- Mike Ulrich, Google, [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/), *Site Reliability Engineering* ch. 22, online edition © 2017, Queue Management and retry-budget paragraphs including the JavaScript example. Short queues suit sustained excess. A recoverable burst can justify buffering. Three retries plus the initial attempt at three layers permits 64 visits versus 27 under the report's three attempts per layer. Both assume every attempt invokes the next layer and all retries are exercised. Neither predicts what Slack observed.
- SQLite project, [Checkpoint a database](https://www.sqlite.org/c3ref/wal_checkpoint_v2.html), live C API, PASSIVE through TRUNCATE and paragraphs on lock acquisition and giving up a wait, and [PRAGMA statements](https://www.sqlite.org/pragma.html#pragma_wal_checkpoint), wal_checkpoint modes and last two result paragraphs, live references. A passive call may complete only part of the copying. A busy result need not mean zero progress. RESTART adds a wait for readers still using the log. Only TRUNCATE adds zero length on success. A contending checkpointer can return busy immediately. A quiet interval controlled by all clients is sufficient given the stated time and success assumptions, but stronger than an ordinary restart always requires.
