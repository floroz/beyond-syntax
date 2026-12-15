# 06 · Production engineering

Decide when to release, intervene or recover by measuring what customers can do and testing what happens when a dependency fails.

## 06.01 · Service level objectives and error budgets

**Should we ship a routine change after a bad week?**

**Decision.** A booking service targets 99.9% success for valid requests over a rolling 28 days. Of two million eligible requests, 2,200 failed. The next release improves report formatting.

**Reasoning.** The service level indicator is the fraction of valid requests that succeeded, here 99.89%. The service level objective is the 99.9% target. That leaves an error budget of 0.1%, or 2,000 failures at this volume. The service exceeded it by 200. Under a policy that pauses routine releases until the target is met again, defer formatting and investigate the failures. Recalculate as old requests leave the window and new ones enter. A good week alone cannot settle the decision. Agree in advance which urgent fixes can still ship.

**Check.** A video starts successfully but freezes after ten seconds. Why can the start metric stay healthy? Define a second fraction that measures uninterrupted viewing and specify how to handle viewers who deliberately stop early.

**Evidence.** [S1] [S2]

## 06.02 · Resource isolation and overload control

**How can a slow thumbnail service stop file uploads?**

**Decision.** Uploads and thumbnail generation share 40 workers. A slow image library keeps every worker busy. Uploads must remain available, but previews can arrive minutes later.

**Reasoning.** Each stalled preview occupies a worker until it finishes or releases the slot. A larger pool can still fill if previews keep arriving faster than they finish. Reserve workers for uploads and cap concurrent previews. This separation, called a bulkhead, can leave reserved capacity idle. Bound the preview queue too. When it fills, save the original with a pending flag so a background process can find and retry it later. Under sustained slowdown, check upload latency and the age of the oldest pending preview, including work outside the queue.

**Check.** Exports and searches have separate workers but share ten database connections. Exports can hold all ten. What limit would leave three for searches, and what would you measure to see whether three suffice?

**Evidence.** [S3] [S4] [S5]

## 06.03 · Least privilege and separation of duties

**Should a nightly reporting job inherit the operator’s access?**

**Decision.** The job reads regional totals and writes one report. Its operator can also edit invoices and view individual records. Reusing the operator’s account would simplify setup.

**Reasoning.** A reporting bug could overwrite invoices if the job inherits that authority. Apply least privilege by giving the job its own identity, permission to read a view containing only regional totals and permission to write only to the report destination. Verify that direct reads of individual records and invoice edits fail. Separation of duties addresses a different risk. If invoice corrections require independent review, let the operator propose a correction and require another authorized person to approve it. A separate job account alone cannot enforce that rule.

**Check.** A support tool needs to confirm whether an export finished. What should its identity be able to read? Name one allowed action and one denied action that would demonstrate the boundary.

**Evidence.** [S6]

## 06.04 · Artifact integrity in deployment pipelines

**Did production receive the build that passed acceptance tests?**

**Decision.** A team rebuilds a tagged commit for each environment. Staging passed, but the production build picked up a different dependency. Each environment requires its own database address.

**Reasoning.** A source tag leaves room for changes in tools and dependencies. Build one package and store its digest, a fingerprint of its bytes, with the acceptance test result in a trusted record. Promote that package and compare its digest with the recorded value before each deployment. Stop on a mismatch. Supply the database address separately, then test connectivity in each environment. Identical packages can still behave differently when they connect to different databases.

**Check.** Only one region fails, although both packages match the tested digest. Which configuration value and which property of the database would you compare before rebuilding?

**Evidence.** [S7]

## 06.05 · Canary releases and sampling bias

**Is a clean five-percent rollout enough to proceed?**

**Decision.** A new invoice calculator has served five percent of accounts for an hour without reporting errors. All sampled accounts bill in their home currency. The change touches currency conversion.

**Reasoning.** A canary exposes a limited group to a release before wider rollout. Here, no invoice has exercised conversion. Waiting longer on the same traffic might teach us nothing. Hold expansion. Replay invoices that require conversion through both versions, using the same exchange rates and disabling writes and notifications. Compare totals against approved rounding examples too. Both versions could share a mistake. Investigate unexplained differences before widening the rollout to accounts that actually convert currencies.

**Check.** A scheduling change passes weekday traffic. Choose a weekend case that could follow a different rule. What clock and time zone would you set to replay it without sending real reminders?

**Evidence.** [S2] [S8]

## 06.06 · Observability and actionable alerting

**Which signal should wake the on-call engineer?**

**Decision.** A search cluster reaches 85% CPU every night during indexing. Searches usually stay fast. Yesterday a small region timed out while global CPU remained low.

**Reasoning.** Global averages can hide a regional outage, and a request waiting on a dependency may use little CPU. For each region, track the share of searches that time out or exceed the customer’s latency target. Page when that share threatens the reliability target quickly enough to require immediate action. A longer window establishes the scale of the problem and a shorter one confirms it is ongoing. Where traffic is sparse, run scheduled test searches and report them separately so successful probes cannot dilute real failures. Use CPU and indexing activity to diagnose the cause.

**Check.** A lunch queue doubles but drains on time. If delivery is due in ten minutes and intervention takes three, when would the age of the oldest pending item start to warrant action? State your assumptions about remaining processing time.

**Evidence.** [S9] [S10]

## 06.07 · Recovery objectives and restoration testing

**Can we promise a two-hour recovery with hourly backups?**

**Decision.** A records service can lose at most fifteen minutes of updates and must resume within two hours. Hourly snapshots succeed. Nobody has timed a restore.

**Reasoning.** The recovery point objective limits the gap between the last recoverable state and the interruption. A failure at 10:59 with only a 10:00 snapshot leaves a 59-minute gap. Add more frequent snapshots or preserve a continuous log of changes for replay. Rehearse in isolation with timestamped test writes and verify a complete, consistent sequence through at least 10:44. The recovery time objective runs from interruption until customers can use the service again. Include detection, provisioning, restoration and validation. For this failure, a successful customer operation must be possible by 12:59.

**Check.** An archive restores in forty minutes, then takes three hours to rebuild a required search index. Which objective does it miss? What evidence would you need to assess the other one?

**Evidence.** [S11] [S12]

## 06.08 · Software delivery performance measurement

**Did doubling deployment frequency improve delivery?**

**Decision.** One service made ten production deployments one week and twenty the next. One deployment in the first week and four in the second caused failures requiring immediate intervention. Management wants every team to adopt the new process.

**Reasoning.** Frequency doubled. The observed change fail rate rose from 1/10 (10%) to 4/20 (20%). Count each failed deployment once, even if it takes several fixes. Some of the twenty deployments may themselves be fixes. The deployment rework rate is the share of all deployments that were unplanned responses to production incidents. The four failures alone cannot tell us that share. Also measure lead time from commit to production and time to restore service after a failed deployment. Compare several weeks for this service using consistent definitions. Inspect the four failures, changes in release size and customer impact. Two small samples cannot establish a lasting effect or its cause. Hold off on a wider mandate.

**Check.** A team batches unrelated changes to lower its incident count. Two of five deployments now need immediate intervention. Calculate the change fail rate and explain how lead time and recovery time could reveal costs hidden by the lower count.

**Evidence.** [S13] [S14] [S15]

## Sources

The scenarios, numbers and checks are teaching examples. The sources support the principles below. Operational choices such as reserving workers, replaying invoices and setting release exceptions depend on the service.

- S1 · Google, [The Site Reliability Workbook, Example Error Budget Policy](https://sre.google/workbook/error-budget-policy/) — a four-week release rule with exceptions for critical and security fixes.
- S2 · Google, [The Site Reliability Workbook, Implementing SLOs](https://sre.google/workbook/implementing-slos/) — ratios of good to eligible events, rolling windows and correctness checks against known outputs.
- S3 · Michael Nygard, [Release It!, second edition, Stability Antipatterns](https://media.pragprog.com/titles/mnee2/antipatterns.pdf#page=12) — the integration points excerpt explains how slow failures occupy threads and exhaust capacity.
- S4 · Microsoft, [Bulkhead Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — isolating worker and connection pools, including utilization costs.
- S5 · Google, [Site Reliability Engineering, Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) — limiting queues, prioritizing work and testing degraded operation.
- S6 · Google, [Building Secure and Reliable Systems, Design for Least Privilege](https://google.github.io/building-secure-and-reliable-systems/raw/ch05.html) — restricting automated tasks, testing policy and requiring another person’s approval.
- S7 · Jez Humble and David Farley, [Continuous Delivery, Deployment Pipeline Practices](https://www.informit.com/articles/article.aspx?p=1621865&seqNum=3) — building once, verifying hashes across stages and separating configuration.
- S8 · Google, [The Site Reliability Workbook, Canarying Releases](https://sre.google/workbook/canarying-releases/) — representative traffic, candidate comparisons and risks of copied requests affecting shared state.
- S9 · Google, [Site Reliability Engineering, Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) — paging on clear symptoms and using internal signals for diagnosis.
- S10 · Google, [The Site Reliability Workbook, Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) — paired alert windows and the risk that synthetic traffic obscures real failures.
- S11 · AWS, [Availability and recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html) — separate limits for lost updates and service interruption.
- S12 · Google, [Site Reliability Engineering, Data Integrity](https://sre.google/sre-book/data-integrity/) — point-in-time recovery, consistency checks and repeated end-to-end restore tests.
- S13 · Nicole Forsgren, Jez Humble and Gene Kim, [Accelerate, chapter 2, Measuring Performance](https://itrevolution.com/wp-content/uploads/2022/06/ACC_excerpt.pdf#page=45) — the original four measures and the case for shared outcomes over activity counts.
- S14 · DORA, [Software delivery performance metrics](https://dora.dev/guides/dora-metrics/) — five measures, including deployment rework, interpreted over time for one service.
- S15 · DORA, [A history of DORA’s software delivery metrics](https://dora.dev/insights/dora-metrics-history/) — why recovery now covers failed deployments specifically and how rework entered the model.
