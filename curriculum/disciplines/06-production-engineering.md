# 06 · Production engineering

Decide whether to release, intervene or recover by tracing a customer’s request through the systems that measure it.

The cases, quantities, policies and checks are invented. The [research notebook](../../research/sources/06/README.md) separates the evidence from the calculations and editorial decisions.

## 06.01 · Service level objectives and error budgets

**Can we ship a formatting change when the booking dashboard says 99.91% success?**

**Decision.** Our service level objective promises success for 99.9% of valid booking requests reaching the gateway over a rolling 28 days. The application saw 1,999,600 requests and failed 1,800. The gateway rejected another 400 valid requests before forwarding them.

**Reasoning.** The dashboard misses every early rejection. Count each eligible request once at the gateway. The corrected service level indicator is 1,997,800 successes out of two million, or 99.89%. The error budget allows 2,000 failures at this volume. We’re 200 over. Our policy pauses routine releases until the window meets the objective again, with exceptions for critical and security fixes. Defer formatting.

**Check.** Tomorrow 250 failures leave the window and 100 enter. Volume stays constant. Can we resume? With 2,050 failures we still need 50 more to leave without replacement.

**Evidence.** [S1] [S2] [S22] · [Notes](../../research/sources/06/README.md#0601--who-disappeared-from-the-denominator)

## 06.02 · Resource isolation and overload control

**Why are uploads timing out while the preview queue is empty?**

**Decision.** Uploads and previews share 40 workers. Each preview holds a worker for four seconds waiting on a remote renderer. Eight previews arrive each second. At peak, uploads need twelve workers. Previews can wait ten minutes.

**Reasoning.** At steady load, 8 × 4 = 32 workers can wait with no previews queued. Eight remain for uploads. A longer queue won’t help. Reserve twelve for uploads and cap previews at 28. This can leave reserved workers idle. At most seven previews finish per second on average, so the backlog grows by at least 60 a minute. Bound the queue. Have a scheduler retry marked originals and track their age against ten minutes. To keep up, cut worker time to 3.5 seconds or add four preview workers. Draining the backlog takes spare capacity beyond that.

**Check.** Separate workers still share ten database connections. To reserve three for searches, cap competing use at seven. Check search latency under load.

**Evidence.** [S3] [S4] [S5] [S16] · [Notes](../../research/sources/06/README.md#0602--where-did-the-workers-go)

## 06.03 · Least privilege and separation of duties

**Does a second account make an invoice correction independent?**

**Decision.** A nightly job reads regional totals and publishes one report. Its operator can propose invoice corrections. To avoid waiting for a reviewer, the team wants the job to approve every correction the operator submits.

**Reasoning.** The operator could now cause any proposed change to take effect alone. For least privilege, restrict the job’s own identity to reading regional totals and writing that report. Verify it can publish but cannot read individual invoices, edit them or approve corrections. These denials leave other permissions unverified. For independent review, a different authorized person must approve the exact correction. If €40 becomes €400 after approval, block the edit until reviewed again.

**Check.** A deployment lists two reviewers but requires only one approval. Could the initiator sign off? Check whether self-review and administrator bypass are disabled before relying on that rule.

**Evidence.** [S6] [S19] [S23] · [Notes](../../research/sources/06/README.md#0603--who-can-cause-the-change)

## 06.04 · Artifact integrity in deployment pipelines

**Can two regions use the same image digest and run different builds?**

**Decision.** Staging on x86 passed acceptance tests. Production adds an Arm region. Staging and both regions pin digest `I`. Should we admit both regions on the strength of the staging result?

**Reasoning.** A digest identifies particular content. Here `I` identifies an index of two manifests. Each manifest identifies the configuration and layers of one image. The x86 host selects `X` and the Arm host selects `A`. Only `X` was tested. Hold Arm until `A` passes on its target platform. Record each tested manifest digest and platform with the acceptance result, then verify the selected image against that trusted record. Promote those builds unchanged. Rebuilding the same source tag can pick up different dependencies.

**Check.** Two x86 regions run `X` but only one fails to save orders. Compare their configured database endpoints and schema versions. Test a write in isolation before blaming the build.

**Evidence.** [S7] [S20] [S24] · [Notes](../../research/sources/06/README.md#0604--which-bytes-passed)

## 06.05 · Canary releases and sampling bias

**Would another hour of clean invoices justify a wider rollout?**

**Decision.** A new calculator serves a canary group of 5% of accounts. None use currency conversion. The change moves rounding from each converted line to the invoice total.

**Reasoning.** More invoices from these accounts cannot exercise the change. Replay a conversion on isolated data at fixed rates with writes and notifications disabled. Two lines convert to exactly $0.005 each. Rounding half up to cents per line gives $0.02. Adding first gives $0.01. Both versions return success. For this customer, the billing agreement requires rounding each line, so stop the rollout. After correction, compare against approved examples and include converting accounts in the next limited release.

**Check.** A new filter classifies every test request correctly but makes long requests unusually expensive. Before expanding, compare CPU time per request and latency against the old filter on identical inputs under comparable load.

**Evidence.** [S2] [S8] [S18] · [Notes](../../research/sources/06/README.md#0605--what-could-the-canary-possibly-detect)

## 06.06 · Observability and actionable alerting

**Should we page when the median search takes one millisecond?**

**Decision.** One region rejected 300 of its last 500 searches in a millisecond each. All other searches took longer and succeeded. Those five minutes contain the only failures in an hour with 6,000 regional and 600,000 global searches.

**Reasoning.** Fast rejections put the five-minute regional median at one millisecond. Globally, just 0.05% failed. Our rule pages when regional failures exceed 1% over both an hour and five minutes. The hour shows substantial harm at 5%. The last five minutes show recent harm at 60%. Page now. Shift traffic only if a healthy region has capacity and a trial shows improvement. Inspect CPU and successful search latency separately. When the short window clears, the old failures alone won’t keep this alert firing.

**Check.** Two real searches fail while 998 synthetic checks pass. Pooling gives 0.2%. Keep probes separate and investigate whether they exercise the failing path.

**Evidence.** [S9] [S10] [S16] [S18] · [Notes](../../research/sources/06/README.md#0606--did-fast-errors-improve-the-median)

## 06.07 · Recovery objectives and restoration testing

**The newest archived change is four minutes old. Can we promise fifteen minutes of data loss at most?**

**Decision.** At 10:59 a PostgreSQL database fails. An hourly base backup from 10:00 and archived transaction logs through 10:55 survive. One required log segment after 10:37 is missing. There’s no other copy.

**Reasoning.** A drill recovers only through 10:37. Later logs cannot bridge the gap. That puts 22 minutes of updates at risk against a fifteen-minute recovery point objective. Verify a continuous sequence of test writes through at least 10:44. The two-hour recovery time objective gives us until 12:59 to restore customer operations. Time detection, provisioning, replay and validation together. Rehearse regularly with actual backups.

**Check.** The missing segment turns up. Replay reaches 10:55 by noon, but a required index keeps searches offline until 13:15. The data gap meets the objective. Service returns sixteen minutes late.

**Evidence.** [S11] [S12] [S17] [S21] [S25] · [Notes](../../research/sources/06/README.md#0607--which-recovery-point-can-we-actually-reach)

## 06.08 · Software delivery performance measurement

**Deployments doubled and the change fail rate halved. Should every team adopt the process?**

**Decision.** One service deployed ten times last week and twenty this week. Each week one deployment required immediate intervention. This week ten deployments were unplanned responses to that single production incident.

**Reasoning.** The change fail rate fell from 1/10 to 1/20, or 10% to 5%. The ten fixes increased the denominator. This week’s deployment rework rate is 10/20, or 50%. The other ten deployments might include planned follow-up work. Before expanding the trial, compare several weeks for this service. Check time from commit to production, time to recover from failed deployments and customer impact. Two weeks cannot establish what caused the change.

**Check.** Only one of five deployments needs immediate intervention. It triggers three tickets. Count it once for a 20% change fail rate. For rework, count unplanned deployments responding to production incidents.

**Evidence.** [S13] [S14] [S15] [S26] · [Notes](../../research/sources/06/README.md#0608--which-deployments-broke-service-and-which-repaired-it)

## Sources

- S1 · Steven Thurgood, [Example Error Budget Policy](https://sre.google/workbook/error-budget-policy/) — SLO Miss Policy.
- S2 · Steven Thurgood and David Ferguson, [Implementing SLOs](https://sre.google/workbook/implementing-slos/) — What to Measure, Pipeline freshness, coverage, and correctness, Choosing an Appropriate Time Window.
- S3 · Michael T. Nygard, [Release It!, second edition](https://media.pragprog.com/titles/mnee2/antipatterns.pdf#page=12) — ch. 4, Integration Points, pp. 11–12.
- S4 · Microsoft, [Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Solution, When to use this pattern.
- S5 · Mike Ulrich, [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) — Threads, Queue Management, Load Shedding and Graceful Degradation.
- S6 · Oliver Barrett, Aaron Joyner and Rory Ward, [Design for Least Privilege](https://google.github.io/building-secure-and-reliable-systems/raw/ch05.html) — Testing of least privilege, Multi-Party Authorization.
- S7 · Jez Humble and David Farley, [Continuous Delivery, Deployment Pipeline Practices](https://www.informit.com/articles/article.aspx?p=1621865&seqNum=3) — Only Build Your Binaries Once, Deploy the Same Way to Every Environment, Smoke-Test Your Deployments.
- S8 · Alec Warner and Štěpán Davidovič, [Canarying Releases](https://sre.google/workbook/canarying-releases/) — Choosing a Canary Population and Duration, Traffic Teeing.
- S9 · Rob Ewaschuk, [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) — Symptoms Versus Causes, The Four Golden Signals.
- S10 · Steven Thurgood, [Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) — Multiwindow, Multi-Burn-Rate Alerts, Generating Artificial Traffic.
- S11 · AWS, [Availability and recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html) — Recovery objectives.
- S12 · Raymond Blum and Rhandeev Singh, [Data Integrity](https://sre.google/sre-book/data-integrity/) — Knowing That Data Recovery Will Work.
- S13 · Nicole Forsgren, Jez Humble and Gene Kim, [Accelerate](https://itrevolution.com/wp-content/uploads/2022/06/ACC_excerpt.pdf#page=48) — ch. 2, pp. 15–17, fig. 2.1 and p. 27.
- S14 · Nathen Harvey, [DORA’s software delivery performance metrics](https://dora.dev/guides/dora-metrics/) — Throughput and instability, Common pitfalls.
- S15 · Nathen Harvey, [A history of DORA’s software delivery metrics](https://dora.dev/insights/dora-metrics-history/) — Refining definitions, From four keys to five.
- S16 · AWS, [Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — Testing, Visibility, Watching out for queues.
- S17 · GitLab, [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/) — Broken recovery procedures, Recovering GitLab.com.
- S18 · John Graham-Cumming, [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/) — What happened, WAF Threats, What went wrong.
- S19 · GitHub, [Deployments and environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments) — Required reviewers, Allow administrators to bypass configured protection rules.
- S20 · Kubernetes, [Images](https://kubernetes.io/docs/concepts/containers/images/) — Image names, Multi-architecture images with image indexes.
- S21 · Jason Warner, [October 21 post-incident analysis](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/) — October 22, 2018, 11:12 to 23:03 UTC.
- S22 · Ben McCormack and William Bonnell, [SLO Engineering Case Studies](https://sre.google/workbook/slo-engineering-case-studies/) — Evernote, Introduction of SLOs.
- S23 · GitHub, [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) — Require pull request reviews before merging.
- S24 · Open Container Initiative, [Image Index Specification v1.1.1](https://github.com/opencontainers/image-spec/blob/v1.1.1/image-index.md) — Example Image Index, and [Image Manifest](https://github.com/opencontainers/image-spec/blob/v1.1.1/manifest.md) — `config` and `layers`.
- S25 · PostgreSQL Global Development Group, [Continuous Archiving and Point-in-Time Recovery](https://www.postgresql.org/docs/17/continuous-archiving.html) — PostgreSQL 17, §25.3 introduction and §25.3.1.
- S26 · Dina Graves Portman, [Are you an Elite DevOps performer? Find out with the Four Keys Project](https://cloud.google.com/blog/products/devops-sre/using-the-four-keys-to-measure-your-devops-performance) — Data extraction and transformation, Change Failure Rate.
