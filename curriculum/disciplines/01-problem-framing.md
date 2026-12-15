# 01 · Problem framing

What would count as success, who can say whether it happened, and which constraints leave room for a different solution?

The cases, policies, quantities and proposed decisions are invented. The [research notebook](../../research/sources/01/README.md) separates source findings from the reasoning in each exercise.

## 01.01 · Requirements elicitation

**Would one extra payroll import prevent missed cutoffs?**

**Decision.** Last month twelve adjustments missed the bank cutoff. Payroll wants imports every five minutes instead of hourly. Each run takes approved items at launch and locks the ledger for 90 seconds.

**Reasoning.** Ask payroll and submission staff to track every adjustment due today. Which received approval by 16:49? Which did the bank accept by 17:00?

Assume processing can overlap and acceptance takes eight minutes. A 16:42 approval reaches the bank at 17:08 on the hourly schedule or 16:53 on five-minute runs. Frequent runs lock the ledger 30% of the time and could delay approvals. Suppose the bank accepts 98 of 100 timely approvals. If the two misses now get approved late, 98/98 looks perfect. Nobody gained.

Test one extra 16:50 run first. It finishes at 16:58 but misses if a larger batch takes eleven minutes. Replay successes as well as misses.

**Check.** Deliveries improved after rerouting, but demand fell too. To estimate the effect, randomly assign comparable depots with separate fleets to each policy. Compare late or missing deliveries among all orders due over the same period.

**Evidence.** [S1] [S2] [S3] [S4] · [Notes](../../research/sources/01/README.md#0101--a-schedule-is-a-hypothesis)

## 01.02 · Ambiguous terms and ownership

**When can a “closed” claim leave the active file?**

**Decision.** Support marks a claim closed when it sends a decision. Accounting closes it when nothing remains payable. One flag stops decision reminders and tells a nightly job to hide the claim from payment staff.

**Reasoning.** On Friday support approves a refund and sends the decision. On Monday the bank rejects the payment. Using support’s flag hides the claim all weekend. Using accounting’s flag to stop reminders leaves support chasing a decision it already sent.

Propose a rule to the archive owner. A claim can leave the file once support confirms it sent notice and accounting confirms nothing is owed. A failed refund stays visible. A denial can close without a settlement date.

**Check.** A student completes coursework but owes fees. Can finance block graduation? Finance can confirm the debt. Ask the registrar whether the policy restricts graduation, issuing a transcript, both or neither.

**Evidence.** [S1] [S5] [S6] [S7] · [Notes](../../research/sources/01/README.md#0102--test-a-term-against-two-actions)

## 01.03 · Stocks and flows

**Will a one-time cleanup or fewer returns shrink the backlog?**

**Decision.** A team has 600 cases awaiting review. Each workday 90 new cases and 30 corrected cases arrive. Reviewers move 100 cases out. Hire help to clear 400 once, or spend longer on each review to prevent returns?

**Reasoning.** The stock counts cases waiting. The flows count entries and exits per workday. Sending a case back for correction counts as an exit while the customer still waits. After the cleanup, 200 remain. At a net gain of 20 per workday, the queue reaches 600 again in twenty workdays.

Suppose better guidance cuts returns to five per day but leaves time for only 90 reviews. With 95 entering and 90 leaving, the queue still grows. Even zero returns would only hold it steady. Neither option shrinks the queue sustainably. Track age since first submission, including unresolved cases and time away for corrections.

**Check.** A notification queue drops from 500 to zero. Logs show 320 deliveries and 180 expirations, with no arrivals. Has service recovered? The count balances, but 180 notifications expired undelivered.

**Evidence.** [S8] [S9] · [Notes](../../research/sources/01/README.md#0103--count-the-right-exits)

## 01.04 · Testing a uniqueness assumption

**When is one matching order still the wrong order?**

**Decision.** A vendor proposes linking invoices by order reference across two acquired firms. A wrong link could expose another customer’s order. Should the team add the issuing firm to the match?

**Reasoning.** Find two distinct orders numbered 417, one from each firm. That single pair disproves global uniqueness. Two copies of the same order leave the claim intact. Test each firm’s references across all its orders and years. A clean sample can miss a collision.

Now an invoice from firm A says 418. Only one order matches, but the original signed purchase order says 417. Adding the firm resolved the original collision. The disagreement cannot tell us which record is wrong. Require one candidate and independent confirmation of the order and customer. Hold conflicts and missing matches for review.

**Check.** Every shipment supposedly has exactly one parcel. Two scans could describe one parcel. Either two distinct parcels or a confirmed shipment with none would disprove the claim.

**Evidence.** [S10] [S11] [S12] · [Notes](../../research/sources/01/README.md#0104--a-collision-and-a-wrong-link-require-different-tests)

## 01.05 · Scope constraints

**What can two engineers promise before Friday’s audit?**

**Decision.** Auditors need every privileged access change for one production system during the 92 days ending yesterday. Operations wants a reusable service for all environments. The event viewer retains 90 days.

**Reasoning.** Preserve the rolling history now. At least two days are already outside the window. An export can match the viewer perfectly and still miss those days. Ask whether auditors accept a reproducible one-time export. Find an archive covering the full period.

Trace independently recorded grants and revocations into the export to find omissions. Trace exported changes back to check whether they occurred. Reconcile the full set. Samples can reveal gaps, and an approval alone cannot establish execution. Report any gap immediately and agree on alternative evidence. Defer automation unless repeatable delivery is itself required.

**Check.** A release requires proof that one database can recover intact within an hour. A successful backup leaves both questions open. Time a restore and verify the data before extending the procedure to the fleet.

**Evidence.** [S13] [S14] [S15] · [Notes](../../research/sources/01/README.md#0105--negotiate-the-deliverable-before-sacrificing-evidence)

## Sources

- S1 · Karl Wiegers and Joy Beatty, [Software Requirements, 3rd ed.](https://ptgmedia.pearsoncmg.com/images/9780735679665/samplepages/9780735679665.pdf#page=41), ch. 6, “Connecting with user representatives” and “Resolving conflicting requirements.”
- S2 · Government Digital Service, [How the discovery phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works), “Define the problem” and “How you’ll measure success.”
- S3 · David Kastelman and Raghav Ramesh, [Switchback Tests and Randomized Experimentation Under Network Effects at DoorDash](https://careersatdoordash.com/blog/switchback-tests-and-randomized-experimentation-under-network-effects-at-doordash/), “Marketplace Experimentation” and “Implementing Switchback Experiments.”
- S4 · Tom Blake, Chris Nosko and Steven Tadelis, [Consumer Heterogeneity and Paid Search Effectiveness](https://www.nber.org/system/files/working_papers/w20171/w20171.pdf), NBER working paper 20171, appendix, fig. 6 and table 5.
- S5 · Eric Evans, [Domain-Driven Design Reference](https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf#page=9), “Bounded Context,” p. 2.
- S6 · Martin Fowler, [Bounded Context](https://martinfowler.com/bliki/BoundedContext.html), electricity meter example.
- S7 · Stripe, [Refund and cancel payments](https://docs.stripe.com/refunds), “Handle failed refunds.”
- S8 · Donella Meadows, [Thinking in Systems, “Bathtubs 101”](https://donellameadows.org/wp-content/userfiles/bathtubs101.pdf#page=5), draft excerpt, p. 5.
- S9 · Jason Warner, [October 21 post-incident analysis](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/), incident timeline, 22 October 2018, 16:45 UTC.
- S10 · David Thomas and Andrew Hunt, [The Pragmatic Programmer](https://pragprog.com/tips/), tip 34, p. 96.
- S11 · UK Government Data Quality Hub, [The Government Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework), “Completeness,” “Uniqueness” and “Accuracy.”
- S12 · Office for National Statistics, [2021 Census linkage to DWP master key and encrypted NINo](https://www.ons.gov.uk/peoplepopulationandcommunity/healthandsocialcare/healthandwellbeing/methodologies/2021censuslinkagetodwpmasterkeyandencryptednino), §4, tables 7–10.
- S13 · Ryan Singer, [Shape Up, ch. 3, “Set Boundaries”](https://basecamp.com/shapeup/1.2-chapter-03), “Setting the appetite” and “Fixed time, variable scope.”
- S14 · US Government Accountability Office, [Assessing Data Reliability](https://www.gao.gov/assets/gao-20-283g.pdf#page=25), GAO-20-283G, pp. 22–23.
- S15 · Amazon Web Services, [Working with CloudTrail event history](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html), “Limitations of Event history.”
