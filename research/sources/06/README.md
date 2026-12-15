# 06 · Production engineering research notebook

Research conducted 15 December 2026 using GPT-6.3 Astra with high reasoning effort.

The editorial question is how to keep software safe and useful as conditions change. I revisited the [eight lessons](../../../curriculum/disciplines/06-production-engineering.md) and their [prior review](../../reviews/06.md). The earlier calculations were sound for their inputs. I changed the inputs to expose decisions that a healthy-looking result could conceal.

All cases are invented, including targets, observations, prices, platform names used as placeholders and operational rules. Field reports below describe their authors’ accounts. Standards and documentation establish narrower implementation properties. Arithmetic and proposed interventions are my derivations and judgments. I ran arithmetic and structural checks only. I did not deploy images, test live access, simulate traffic or restore a database.

## Sequence and coverage

Keep the eight IDs and the order. The service promise gives overload control a priority to protect. Authority, build identity and exposure then answer three different questions about release safety. Paging and recovery apply the promise during an interruption. The closing measurement exercise asks how much apparent delivery progress was incident response. There is no separate lesson proposal. Emergency access during a control-plane outage is a useful extension to a rehearsal, particularly given S18, but would need its own evidence about privileged access and coordination before teaching a procedure.

## Decisions and derivations

### 06.01 · Who disappeared from the denominator?

S2’s backend blind spot changes the release decision before the budget policy is applied. The app records 1,999,600 − 1,800 = 1,997,800 successes, about 99.90998%. The gateway sees 400 additional valid failures, so the same successes now yield 99.89%. The 0.1% allowance on two million attempts is 2,000. Losing 250 failures from the window and gaining 100 leaves 2,050 with an unchanged denominator. At 2,000 the stated policy permits routine work again. Count attempts once. Joining overlapping logs without request identity could double-count. A promise about completed bookings would need a different unit and a way to reconcile retries. S1 provides a pause rule. S22 shows why another team could choose a monthly review and a different response.

### 06.02 · Where did the workers go?

S3’s waiting thread and S4’s connection pools make the hidden resource explicit. With one blocking worker per request, evenly spaced arrivals and four seconds of occupancy, 8 × 4 = 32 slots can be busy even with an empty preview queue. At peak we need 44 slots. Reserving twelve leaves 28, or 28 / 4 = 7 completions per second at best in steady state. To match eight arrivals per second, 28 workers need at most 28 ÷ 8 = 3.5 seconds each, or four-second work requires 8 × 4 = 32 slots. Matching arrivals alone cannot drain prior work. At the original cap one deferred preview per second accumulates, even after the bounded queue fills. Storing a pending flag moves waiting work elsewhere. It needs a scanner or equivalent scheduling mechanism, a catch-up plan and a limit on acceptable age. S5 and S16 favor early rejection for some traffic. The preview promise here allows delay. If the surge is short and later capacity clears it within that promise, buffering may suffice. The transfer assumes all competing uses share one cap and makes no claim that three connections meet demand.

### 06.03 · Who can cause the change?

S6 separates a job’s capabilities from the humans needed for a sensitive operation. A second account that approves anything its operator proposes gives that person unilateral authority. Test the job’s legitimate output and specific forbidden actions. Passing these tests leaves inherited rights and other paths unresolved. S19 gives a real case where the number of names on a list overstates the number of approvals required. S23 makes the version of the approved action material. The €40 approval cannot cover €400. The exact-change rule is our design choice. It entails more reviews, and its effectiveness depends on identity, bypasses, reviewer context and the ability to decline.

### 06.04 · Which bytes passed?

S7 explains why promoting a tested build is safer than relying on a source tag. The first draft stopped at a matching digest. S20 and S24 identify the missing level of detail. In the example the fixed index I maps Linux/x86 to X and Linux/Arm to A. These are symbolic identifiers. A stable I proves the list did not move under the assumed digest and trust model. It says nothing about whether A was exercised. Require a matching pass for the selected manifest and platform. If the deployment already references one tested manifest directly, there is no index ambiguity. Neither digest matching nor a smoke test establishes trustworthy build provenance or full environmental parity.

### 06.05 · What could the canary possibly detect?

S8 makes the changed path and its inputs the sampling unit. A cohort with zero conversions yields zero evidence about conversion even after another hour. S2’s known-output approach supplies a way to resolve disagreement between implementations. With exact decimal amounts and positive half-up rounding, twice the rounded value of 0.005 is 0.02. The rounded sum is 0.01. A contract requiring rounding only the aggregate would reverse the verdict. Isolate replay from writes, notifications and shared mutable dependencies. S18 pushes the transfer beyond functional correctness. A fair comparison holds input complexity and operating conditions close. If both versions degrade together, inspect absolute service targets and shared bottlenecks.

### 06.06 · Did fast errors improve the median?

S9 and S16 converge on the same measurement trap. With 300 of 500 regional observations at one millisecond and all others slower, both middle observations are rejections. The fractions are 300 / 500 = 60%, 300 / 6,000 = 5% and 300 / 600,000 = 0.05%. The single local rule borrows S10’s paired windows without claiming its full budget calibration. Regional grouping and the trigger are local choices. Recheck destination capacity before shifting traffic. S18’s first external alert gives a reason to keep synthetic checks even though S10 cautions against pooling them. In the transfer, 2 / 1,000 = 0.2% hides 2 / 2 real failures. Two attempts justify investigation, with too little evidence to infer a persistent rate.

### 06.07 · Which recovery point can we actually reach?

S11 defines two independent limits. S25 makes the age of the newest file inadequate in the specific case of a physical base backup and a single required PostgreSQL log chain. Assume a valid backup, no alternate chain and a drill confirming a consistent state through 10:37. The gap to 10:59 is 22 minutes. The oldest acceptable point is 10:44 and service is due by 12:59. Recovering through 10:55 leaves four minutes at risk. Returning at 13:15 takes 136 minutes. S12 asks for end-to-end testing. S17 shows how a missing backup and slow storage can both hurt recovery. S21 shows the separate decision about when the service is usable. If search is optional, the transfer needs a different finish line.

### 06.08 · Which deployments broke service and which repaired it?

S13 treats frequency as a proxy for smaller batches. S14 and S15 motivate testing how it can move with unplanned work. Each week has one distinct deployment requiring intervention, so 1 / 10 = 10% and 1 / 20 = 5%. Ten of the twenty were unplanned incident responses, giving 50% rework. The other ten need not all be features. Last week’s rework is unknown. A repair can itself fail, so the two sets need not be disjoint. In the transfer, three tickets link to one failed deployment out of five, giving 20%. S26’s identifier join needs deduplication at the deployment level and a separate link to remedial work. The book’s team-set targets and the guide’s warning about quotas can coexist if the team uses them to investigate its own work. Neither justifies mandating the process on these observations.

## Source record

S1–S15 were inherited credits. I reopened the relevant passages for each. S16–S26 are additional sources. Links and locators identify the material checked. Access was selective throughout, including publisher excerpts for B20, B21 and B24 and public chapters for B22 and B23. S13 records the recovery from an initially unavailable PDF. Two discovery leads were set aside without relying on or reviewing the preliminary narratives. GitLab’s [GitLab.com database incident](https://about.gitlab.com/blog/gitlab-dot-com-database-incident/) and Cloudflare’s [Cloudflare outage caused by bad software deploy](https://blog.cloudflare.com/cloudflare-outage/) were superseded for this purpose by the detailed postmortems in S17 and S18. No unverified preview or search snippet supplies an evidentiary claim.

### S1 · Steven Thurgood, [Example Error Budget Policy](https://sre.google/workbook/error-budget-policy/) — SLO Miss Policy.

The Site Reliability Workbook, appendix B. Published example dated 19 February 2018. The game team permits normal releases at the target, stops routine changes after a four-week miss and makes exceptions for P0 and security fixes. It separately discusses when to redirect engineering effort, including cases of misclassified traffic. This is a specimen policy for one service. It does not settle how the booking team should classify a request.

### S2 · Steven Thurgood and David Ferguson, [Implementing SLOs](https://sre.google/workbook/implementing-slos/) — What to Measure, Pipeline freshness, coverage, and correctness, Choosing an Appropriate Time Window.

The Site Reliability Workbook, ch. 2, with Alex Hidalgo and Betsy Beyer. The SLI specification describes a promise. The implementation determines what can be seen. In the home-page latency example, a backend log misses requests that never arrive, external probes miss some user cohorts, and client reporting adds another system to maintain. Their game example checks a curated set of known results and notes the representativeness problem. A rolling interval avoids a calendar reset and whole weeks stabilize the weekday mix. None of these choices captures every user journey.

### S3 · Michael T. Nygard, [Release It!, second edition](https://media.pragprog.com/titles/mnee2/antipatterns.pdf#page=12) — ch. 4, Integration Points, pp. 11–12.

B20. Publisher’s 12-page chapter excerpt, P1.0, January 2018. Read the end of Integration Points, particularly the blocking read example. A request may connect and then wait so long for a response that the thread cannot serve other work. Exhausting the pool makes a functioning process effectively unavailable. The transferable point is occupancy of a scarce resource. Exact operating-system timeout behavior and nonblocking implementations are outside the example.

### S4 · Microsoft, [Bulkhead pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — Solution, When to use this pattern.

Azure Architecture Center, updated 19 March 2026. A consumer can allocate separate pools per dependency so one unresponsive destination stops monopolizing connections. The authors also describe queues, workers and the utilization cost of idle reservations. A separate pool protects only the resource actually partitioned. This guidance supplies neither the right pool size nor a guarantee that a shared database stays healthy.

### S5 · Mike Ulrich, [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) — Threads, Queue Management, Load Shedding and Graceful Degradation.

B22. Site Reliability Engineering, ch. 22. Read the resource discussion and the adjacent sections on queues and shedding. Thread exhaustion may even break health checks. Waiting consumes memory and time. The author favors small queues under steady demand but allows larger ones for bursts where service catches up. Rejecting some work can protect useful throughput. Our stored preview obligation has a different lifetime from an expired interactive request.

### S6 · Oliver Barrett, Aaron Joyner and Rory Ward, [Design for Least Privilege](https://google.github.io/building-secure-and-reliable-systems/raw/ch05.html) — Testing of least privilege, Multi-Party Authorization.

B23. Building Secure and Reliable Systems, ch. 5, with Guy Fischman and Betsy Beyer. Also read Least Privilege and Potential Pitfalls under Multi-Party Authorization. Profiles include people, jobs and machines. Tests should exercise expected successes and denials against the operations and data a role requires. A second person can prevent unilateral changes only with sufficient detail and freedom to refuse. Broad emergency access has a different purpose from approving a specific operation. The chapter gives design guidance, not a proof of independence.

### S7 · Jez Humble and David Farley, [Continuous Delivery, Deployment Pipeline Practices](https://www.informit.com/articles/article.aspx?p=1621865&seqNum=3) — Only Build Your Binaries Once, Deploy the Same Way to Every Environment, Smoke-Test Your Deployments.

B21. Publisher’s online chapter extract, 7 September 2010. The authors recount production discrepancies caused by compiler, library or option changes between rebuilds. They suggest propagating one executable and comparing its hash across pipeline stages. Environment settings can travel separately through a common deployment procedure. A short operational test checks the application and its dependencies. The extract predates the particular index case and does not specify how to secure the acceptance record.

### S8 · Alec Warner and Štěpán Davidovič, [Canarying Releases](https://sre.google/workbook/canarying-releases/) — Choosing a Canary Population and Duration, Traffic Teeing.

The Site Reliability Workbook, ch. 16. Also read Metrics Should Be Representative and Attributable and Dependencies and Isolation. Sample size depends on input diversity and how long harm takes to emerge. Process time attributable to serving requests can distinguish a change from host noise. Sending copies to a candidate while discarding its answers can still alter shared caches. Even a control can be contaminated. This motivates an independent expected result and disabling side effects in the exercise.

### S9 · Rob Ewaschuk, [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) — Symptoms Versus Causes, The Four Golden Signals.

B22. Site Reliability Engineering, ch. 6. Read Black-Box Versus White-Box and the concluding discussion as well. A symptom at one layer may be a cause at another. Failed requests can return so quickly that combining their latency with successful requests misleads. Track slow errors too. The author allows definite imminent problems to justify paging before customers report trouble. No universal CPU threshold follows.

### S10 · Steven Thurgood, [Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) — Multiwindow, Multi-Burn-Rate Alerts, Generating Artificial Traffic.

The Site Reliability Workbook, ch. 5, with Jess Frame, Anthony Lenton, Carmela Quinito, Anton Tolchanov and Nejc Trdin. The worked rule requires elevated budget consumption over both one hour and five minutes so recovery can silence a page promptly. Its multiplier of 14.4 belongs to that example. The low-traffic section explains why a successful synthetic path can hide broken stateful requests. Our flat 1% threshold illustrates the conjunction only.

### S11 · AWS, [Availability and recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html) — Recovery objectives.

AWS Well-Architected Framework, live reference. The organization sets two limits. One bounds the elapsed interruption before service is restored. The other concerns the age of the recoverable state at interruption. A backup schedule alone measures neither. The business must say which operations count as restoration.

### S12 · Raymond Blum and Rhandeev Singh, [Data Integrity](https://sre.google/sre-book/data-integrity/) — Knowing That Data Recovery Will Work.

B22. Site Reliability Engineering, ch. 26. Also read Challenges of Maintaining Data Integrity Deep and Wide. Multiple copies may all contain corruption. The authors recommend regular complete recovery exercises that verify actual contents, test resource availability, measure elapsed time and expose dependencies such as access to offsite media. A past pass is evidence about that rehearsal, with no promise the next one will work.

### S13 · Nicole Forsgren, Jez Humble and Gene Kim, [Accelerate](https://itrevolution.com/wp-content/uploads/2022/06/ACC_excerpt.pdf#page=48) — ch. 2, pp. 15–17, fig. 2.1 and p. 27.

B24. Publisher’s copyrighted excerpt of Accelerate (2018). A direct PDF request failed. Opening the indexed publisher PDF at [page 48](https://itrevolution.com/wp-content/uploads/2022/06/ACC_excerpt.pdf#page=48) and [page 58](https://itrevolution.com/wp-content/uploads/2022/06/ACC_excerpt.pdf#page=58) returned the chapter text. Read the selected printed pages, not the full book. The survey asked about commit-to-production time, release cadence as a batch-size proxy, restoration after incidents broadly and changes causing degradation or remediation. Page 27 encourages teams to set targets and warns that punitive measurement distorts reports. The survey does not establish a causal effect for two local weeks.

### S14 · Nathen Harvey, [DORA’s software delivery performance metrics](https://dora.dev/guides/dora-metrics/) — Throughput and instability, Common pitfalls.

DORA guide updated 5 January 2026. The three throughput measures cover commit-to-production time, deployment frequency and time to recover from failed deployments requiring immediate intervention. The two instability ratios count deployments requiring immediate intervention and deployments made as unplanned responses to production incidents. The guide cautions against cross-service rankings and imposed quotas. It supplies definitions, not an incident attribution algorithm.

### S15 · Nathen Harvey, [A history of DORA’s software delivery metrics](https://dora.dev/insights/dora-metrics-history/) — Refining definitions, From four keys to five.

DORA retrospective, 2 January 2026. Recovery narrowed in 2023 to isolate the consequences of deployments from unrelated outages. In 2024 the researchers separated the work of fixing incidents from the frequency with which changes fail. The closing summary describes unplanned bug fixes more broadly than S14. The exercise follows the current guide’s explicit production-incident condition. Both articles reflect the same research program.

### S16 · AWS, [Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — Testing, Visibility, Watching out for queues.

Amazon Builders’ Library, 5 December 2019, served through AWS Builder Center. The author describes stressing a whole service past the load where clients start to see failures and checking whether useful work survives. Fast rejection can improve an aggregate median and hide poor successful responses. Queue age reveals waiting that a server’s own execution timer misses. The rejection discussion concerns disposable requests, which limits its use for promised background work.

### S17 · GitLab, [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/) — Broken recovery procedures, Recovering GitLab.com.

GitLab incident report published 10 February 2017. A backup runner selected an older database client and its failure mail was rejected. The team found no usable recent logical backup there. A roughly six-hour-old snapshot made for staging provided a recovery route, with slow storage on the copy path and additional work to restore webhooks. This was an actual backup failure. The archive gap in the lesson is a separate hypothetical fault.

### S18 · John Graham-Cumming, [Details of the Cloudflare outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/) — What happened, WAF Threats, What went wrong.

Cloudflare postmortem published 12 July 2019. Functional allow/block tests passed. The checks missed runaway CPU consumption, and the rules deployment path allowed immediate global distribution for speed. An external check paged first. CPU evidence later helped identify the responsible component. Read How Cloudflare operates and What’s happened since last Tuesday as well. The proposed staged rollout retained an emergency exception. The event illustrates two distinct blind spots. It cannot establish that any particular sample would have caught the failure.

### S19 · GitHub, [Deployments and environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments) — Required reviewers, Allow administrators to bypass configured protection rules.

GitHub Actions live reference. One listed reviewer can clear a job. Excluding the initiator is a separate option, as is disabling the administrator override. Plan and repository visibility affect feature availability. This gives a concrete test for purported independence, limited to jobs subject to the environment rules. It says nothing about who can edit those rules or use another route to deploy.

### S20 · Kubernetes, [Images](https://kubernetes.io/docs/concepts/containers/images/) — Image names, Multi-architecture images with image indexes.

Kubernetes live reference. Also read Updating images and Image pull policy. A mutable tag can resolve to a different object later. A digest fixes the referenced object. The index section explains how one image reference lets hosts pull different architecture-specific images. The operational advice to pin needs the qualification from S24 when the question concerns which binary passed tests.

### S21 · Jason Warner, [October 21 post-incident analysis](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/) — October 22, 2018, 11:12 to 23:03 UTC.

GitHub incident report, 30 October 2018, updated 19 December 2021. The timeline shows that moving primary databases back improved responsiveness while delayed replicas still returned inconsistent data. Even after synchronization, webhooks and builds remained queued. The team kept status degraded through backlog processing. This is a service-specific definition of recovery. The lesson explicitly makes search a required operation instead of assuming every backlog blocks recovery.

### S22 · Ben McCormack and William Bonnell, [SLO Engineering Case Studies](https://sre.google/workbook/slo-engineering-case-studies/) — Evernote, Introduction of SLOs.

The Site Reliability Workbook, ch. 3, Evernote account by Ben McCormack, with Garrett Plasky, Alex Hidalgo, Betsy Beyer and Dave Rensin. Evernote first used external probes, calendar months for operational review and counted planned maintenance because users still experienced disruption. The team revised its objectives after incidents. In one release discussion it reduced planned windows from five to two. This practitioner account in the same volume as S1 and S2 illustrates a different policy choice. It supplies no comparative estimate of which window works better.

### S23 · GitHub, [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) — Require pull request reviews before merging.

GitHub live reference. A repository can bind approval to the reviewed diff and dismiss an approval when the diff changes. The text distinguishes requiring another reviewer on the latest push from discarding all stale reviews. This is a concrete implementation analogue for the amount change, not a claim that invoice systems inherit repository behavior.

### S24 · Open Container Initiative, [Image Index Specification v1.1.1](https://github.com/opencontainers/image-spec/blob/v1.1.1/image-index.md) — Image Index Property Descriptions, Example Image Index.

OCI specification v1.1.1. The manifests array contains descriptors that can carry platform information. The two-platform example pairs distinct digests with Linux architectures. The specification allows other shapes, including multiple matches, and recommends the first matching entry in that case. The exercise stipulates exactly one unambiguous entry per platform. The accompanying [Image Manifest Specification](https://github.com/opencontainers/image-spec/blob/v1.1.1/manifest.md), v1.1.1, introduction and properties `config` and `layers`, describes the contents of a single image. The format does not attest that either one passed tests.

### S25 · PostgreSQL Global Development Group, [Continuous Archiving and Point-in-Time Recovery](https://www.postgresql.org/docs/17/continuous-archiving.html) — PostgreSQL 17, §25.3 introduction and §25.3.1.

PostgreSQL 17 manual. The introductory recovery condition requires archived write-ahead log files to form an uninterrupted sequence back to at least the start of the base backup. The next section explains how segments encode positions in that sequence. Newer files alone cannot fill a hole. This applies to physical continuous recovery, not to every backup technology. The clock values in the exercise come from a drill, not file modification times.

### S26 · Dina Graves Portman, [Are you an Elite DevOps performer? Find out with the Four Keys Project](https://cloud.google.com/blog/products/devops-sre/using-the-four-keys-to-measure-your-devops-performance) — Data extraction and transformation, Change Failure Rate.

Google Cloud engineering walkthrough, 22 September 2020. In the Four Keys pipeline, queries classify events using service-specific inputs, then deployment identifiers connect incidents to production changes. This makes duplicate ticket joins a concrete counting hazard. The source describes the older four measures and includes a later editorial note about reliability. Use it for data plumbing only. S14 and S15 resolve the current measure names and the scope of recovery.
