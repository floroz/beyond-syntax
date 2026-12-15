# 01 · Problem framing

Before choosing a solution, agree on the outcome, who can confirm it, and what evidence would change the decision.

## 01.01 · Requirements elicitation

**Would running payroll imports more often prevent missed payments?**

**Decision.** Payroll wants imports every five minutes instead of hourly. Last month twelve adjustments missed the bank cutoff. All eventually received approval. Each import locks the ledger for ninety seconds.

**Reasoning.** Ask payroll and bank submission staff when approval is due and what counts as timely submission. Of all adjustments approved on time, what fraction missed the cutoff? Track late approvals separately. Replay the twelve timelines under the proposed schedule, allowing time after approval for the next import, processing and submission. An approval after cutoff is already too late. If earlier imports could have rescued cases, investigate the cost before committing. A ninety-second lock every five minutes would occupy 30% of the time. Actual delays depend on who else needs the ledger then.

**Check.** Dispatch wants faster route calculations. Routes are ready by 8:00, keys arrive at 8:20 and drivers need both. Would finishing routes at 7:55 move departure forward? No, unless keys can also arrive earlier. Ask what triggers key handover.

**Evidence.** [S1]

## 01.02 · Ambiguous terms and ownership

**Can one “closed” flag serve both support and accounting?**

**Decision.** A nightly job archives closed claims, hiding them from payment staff. Support says a claim is closed when it sends a decision. Accounting says it is closed when reimbursement settles.

**Reasoning.** Ask both teams about the same claim on Saturday. Support sent approval on Friday and payment will settle on Monday. Support can stop following up while accounting still needs the record. Each meaning makes sense within its own area of work. Ask support to confirm when it sent the decision and accounting to confirm settlement. Then ask whoever owns archiving to test a proposed rule against both approved and denied claims. Can a claim leave the active file once a decision has gone out and accounting confirms either settlement or that nothing is owed?

**Check.** A student finishes coursework while fees remain unpaid. Who can say whether a diploma may be issued? Academic staff confirm completion, finance confirms the balance and the registrar checks whether the issuance policy links the two.

**Evidence.** [S2]

## 01.03 · Stocks and flows

**Will clearing the backlog once fix the delay?**

**Decision.** A review team starts Monday with 600 pending cases. Each workday 120 enter the queue, including returns, and 100 leave. A contractor can clear 400 immediately. The team could also investigate why cases return.

**Reasoning.** The backlog is a stock measured in cases. Entries and exits are flows measured in cases per workday. After the contractor leaves, 200 cases remain. At unchanged rates the queue gains 20 each workday and returns to 600 after twenty workdays. The cleanup buys time. To shrink the queue at current capacity, the team must prevent more than 20 entries per day. Count how many of the 120 are avoidable returns before relying on that strategy. Preventing exactly 20 would hold the backlog steady. To assess delay, also track how long cases have waited since first submission, including time before any return.

**Check.** A volume gains 80 GB daily and deletes 70 GB. How long does another 300 GB buy? Thirty days at current rates. Deleting 80 GB daily would stop growth but leave the existing data in place.

**Evidence.** [S3]

## 01.04 · Testing a uniqueness assumption

**Can we safely match historical orders by reference number?**

**Decision.** A migration must link invoices to orders without assigning any invoice to the wrong customer. The vendor says references are unique. Two acquired businesses used separate numbering systems.

**Reasoning.** Ask whether each reference identifies at most one order across both businesses and all years being migrated. This is a search for a counterexample. No statistical significance test is needed. In an authorized extract, look first at years when both businesses issued orders. Two distinct orders with reference 417 disprove the claim. Two rows for the same order do not. A clean sample leaves the rest unchecked. Check the full migration set before relying on uniqueness. Even a unique reference can be mistyped on an invoice. Require a single match and independent evidence tying the invoice to that order and customer. Hold unresolved cases for review.

**Check.** Every shipment supposedly has exactly one parcel. Would two tracking scans refute that? No. Look for a split delivery with two distinct parcels under one shipment. A confirmed shipment with no parcel would also break the rule.

**Evidence.** [S4]

## 01.05 · Scope constraints

**What can two engineers responsibly deliver before the audit?**

**Decision.** The audit is in five days. Auditors need evidence of privileged access changes for one production system last quarter. Operations also wants a reusable reporting service for every environment.

**Reasoning.** The audit sets the deadline. The team decides how much effort to invest in reuse. Ask whether auditors will accept a reproducible one-time export and agree which changes and dates it must cover. Check retention immediately. Matching totals between the export and a log that lost its first month would hide the gap. Where possible, trace changes from an independent record into the export to check for omissions. Have the second engineer reproduce the result. Defer the general service and flag any unresolved coverage gap promptly so auditors can assess alternative evidence.

**Check.** A release needs recovery evidence for one database by Friday. Can a successful backup replace a timed restore? It leaves recovery time and data integrity untested. Keep the restore and integrity checks, and defer fleet automation.

**Evidence.** [S5]

## Sources

The scenarios, numbers, checks and proposed decisions are original exercises. The sources support the concepts identified below.

- S1 · Karl Wiegers and Joy Beatty, [Software Requirements, third edition, chapter 6 sample](https://ptgmedia.pearsoncmg.com/images/9780735679665/samplepages/9780735679665.pdf#page=41), on involving representatives of each user group. The [GOV.UK Service Manual](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) covers reframing a proposed solution and deciding how to measure success.
- S2 · Eric Evans, [Domain-Driven Design Reference, “Bounded Context”](https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf#page=9), on where a model applies. Martin Fowler’s [Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) illustrates how different groups give one word different meanings.
- S3 · Donella Meadows, [Thinking in Systems, “Bathtubs 101,” draft excerpt, p. 5](https://donellameadows.org/wp-content/userfiles/bathtubs101.pdf#page=5), on how total inflows and outflows determine whether a stock grows, shrinks or holds steady.
- S4 · David Thomas and Andrew Hunt, [The Pragmatic Programmer, tip 34](https://pragprog.com/tips/), on checking assumptions against real data. The [UK Government Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) distinguishes uniqueness, completeness and accuracy.
- S5 · Ryan Singer, [Shape Up, chapter 3](https://basecamp.com/shapeup/1.2-chapter-03), on choosing a time budget and varying scope. The US Government Accountability Office, [Assessing Data Reliability, pp. 22–23](https://www.gao.gov/assets/gao-20-283g.pdf#page=25), explains how tracing from source records can reveal omissions and where that method has limits.
