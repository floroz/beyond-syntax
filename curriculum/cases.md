# Three decisions that cross disciplines

Each case starts where a useful check has already passed. Decide whether to proceed, then name one fact that could change your answer. The first case is invented. The next two draw on incident reports. The proposed decisions and variations are ours.

## All the invoices matched. Can we send them?

**[01.04](disciplines/01-problem-framing.md#0104--testing-a-uniqueness-assumption) → [02.01](disciplines/02-computational-thinking.md#0201--problem-specification) → [03.04](disciplines/03-software-design.md#0304--design-by-contract) → [04.04](disciplines/04-correctness-and-verification.md#0404--property-based-testing)** · Identity, acceptable output, contract, counterexample.

Two orders have references 417 and *missing*. Two invoices have references 417 and *missing*. The import joins on reference, finds one order per invoice and preserves the total amount. Each order key occurs once. Would you release both invoices?

**Try the smallest failure.** Leave just the two rows with missing references. A [pandas merge](https://pandas.pydata.org/docs/reference/api/pandas.merge.html) can pair them even when the uniqueness check passes. The software has matched two absences. Nobody has identified the buyer.

**Decision.** Hold the unknown pair. For each invoice, require a present key in the right numbering system, one candidate order and corroborating customer evidence. Account for each input exactly once as released or held. A test that checks only totals would accept a swap between customers.

**Change one fact.** The same buyer places two equal orders. Does a matching customer and amount settle which order to bill? Require evidence that distinguishes the orders, such as a verified purchase order number.

## The rule only observes traffic. Can it go everywhere?

**[02.02](disciplines/02-computational-thinking.md#0202--asymptotic-growth) → [03.05](disciplines/03-software-design.md#0305--interface-specification) → [04.05](disciplines/04-correctness-and-verification.md#0405--test-doubles-and-fidelity) → [06.05](disciplines/06-production-engineering.md#0605--canary-releases-and-sampling-bias) → [07.04](disciplines/07-engineering-organizations.md#0704--decision-rights-and-delegated-authority)** · Cost, contract, test fidelity, rollout, authority.

[Cloudflare’s July 2019 report](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/) describes a rule that passed functional tests and ran in simulation mode. It could not block a request by policy. Evaluating it still exhausted processors across the network.

**Decision.** Before widening the rollout, exercise the real evaluator on varied request sizes. Measure work per request and the effect on other traffic. Start with a small, representative share of load and give a named responder authority to stop expansion. A correct yes or no answer can arrive too late to use.

**Change one fact.** The replacement engine [bounds matching time linearly](https://github.com/google/re2) as input grows for a fixed expression. Can we skip the trial? Doubling the number of rules can still double the work at a fixed input size. Check that the engine supports the required rules and the whole set fits the service’s time budget.

## The link is back. Can we switch back?

**[05.12](disciplines/05-architecture-and-distributed-systems.md#0512--linearizability-quorums-and-availability) → [05.08](disciplines/05-architecture-and-distributed-systems.md#0508--replication-lag-and-read-your-writes) → [01.03](disciplines/01-problem-framing.md#0103--stocks-and-flows) → [06.07](disciplines/06-production-engineering.md#0607--recovery-objectives-and-restoration-testing)** · Authority, visibility, backlog, recovery.

In [GitHub’s October 2018 incident](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/), connectivity returned after 43 seconds. A new database primary had been selected. Some earlier writes existed only in the east, and new writes accumulated in the west. Which copy should serve everyone?

**Decision.** Neither history alone covers both sets of writes. Preserve both, identify the differences and reconcile conflicting operations before treating a single history as complete. The [failover design](https://github.blog/engineering/infrastructure/mysql-high-availability-at-github/) let a majority of coordinators choose a primary. Those votes carried no proof that every database update had reached it.

**Change one fact.** Every write is now accounted for, but 12,000 notifications remain. At 300 deliveries and 250 arrivals per second, clearing them takes four minutes. If arrivals rise to 300, the queue stops shrinking. Report recovery separately for reading records and receiving notifications. The rates here are invented.

[Source notes, incident timelines and limits](../research/sources/cases.md)
