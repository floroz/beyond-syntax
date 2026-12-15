# Curriculum review · 15 December 2026

## Comparative revision

Seven independent GPT-6.3 Astra editors with reasoning effort set to High worked in fresh contexts, in batches of up to three. Each received the [brief](../editor-brief.md), one discipline, its earlier review and assigned reading list entries. The [notebooks](../sources/README.md) separate public evidence from derivations, teaching cases and open questions.

**Scope decision.** Keep the seven disciplines and all 53 lesson IDs. Reading in numeric order moves from deciding what counts, through modeling, implementation and verification, to failures across machines and coordination across people. The main gap was answering a new question with evidence that settled only the previous one. The [three cases](../../curriculum/cases.md) make readers cross those boundaries. They also let readers start with a production failure and work backward.

| Boundary | What the reader can carry forward | Where the earlier answer stops working |
|---|---|---|
| 01 → 02 | Specify who or what a record represents before choosing how to combine rows. | A deterministic winner in [02.01](../../curriculum/disciplines/02-computational-thinking.md#0201--problem-specification) can still be the wrong entity in [01.04](../../curriculum/disciplines/01-problem-framing.md#0104--testing-a-uniqueness-assumption). Declare the key first. |
| 02 → 03 | State what must remain true after each step in [02.04](../../curriculum/disciplines/02-computational-thinking.md#0204--loop-invariants). | A public method also needs a rule about who can ensure the precondition. Stock may change between calls in [03.04](../../curriculum/disciplines/03-software-design.md#0304--design-by-contract). |
| 03 → 04 | [03.08](../../curriculum/disciplines/03-software-design.md#0308--legacy-seams) finds a place to substitute behavior. [04.03](../../curriculum/disciplines/04-correctness-and-verification.md#0403--characterization-testing-and-seams) records what happens there. | An observed result does not authorize changing it. Return to [03.09](../../curriculum/disciplines/03-software-design.md#0309--behavior-preserving-refactoring) only after establishing the intended policy. |
| 04 → 05 | The seat test in [04.05](../../curriculum/disciplines/04-correctness-and-verification.md#0405--test-doubles-and-fidelity) exposes an overwrite even when the final count is one. | Protecting one row in [05.06](../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0506--optimistic-concurrency-control) leaves the two-row budget in [05.07](../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0507--transaction-isolation-and-write-skew) exposed. State which writes can break the rule. |
| 05 → 06 | Estimate work added by retries in [05.11](../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0511--retry-amplification-and-overload). | Limiting one queue can hide work stored elsewhere. Count deferred work in [06.02](../../curriculum/disciplines/06-production-engineering.md#0602--resource-isolation-and-overload-control) and observe the user’s delay. |
| 06 → 07 | [06.08](../../curriculum/disciplines/06-production-engineering.md#0608--software-delivery-performance-measurement) separates failed changes from deployments spent repairing them. | [07.05](../../curriculum/disciplines/07-engineering-organizations.md#0705--performance-measurement-and-incentive-effects) asks how a quota might change which work people do. A changed ratio alone cannot establish motivation or cause. |

### Decisions about depth

- **Indexes belong with routing in [05.09](../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0509--partitioning-indexes-and-workload-skew).** A hot tenant and an expensive lookup can coincide. A local index changes the cost of the lookup and each insert. It cannot change which shard receives the tenant’s writes. This is a more useful comparison than adding another possible bottleneck to [05.01](../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0501--quality-attribute-scenarios).
- **Keep the cache inside [05.08](../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0508--replication-lag-and-read-your-writes).** A stale fill can outlive replica lag. The useful check is whether the reader’s minimum revision survives every path that can return a value. Moving this into a separate lesson would let the database-only answer appear complete.
- **Teach authority in two steps.** The intersecting majorities in [05.12](../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0512--linearizability-quorums-and-availability) expose the difference between observing a write and enforcing a conditional claim. The [paused writer extension](../sources/05/README.md#when-the-old-owner-resumes) then asks who rejects an old owner’s late effect. The [GitHub timeline](../sources/cases.md#failover-and-recovery) distinguishes choosing a primary from preserving the data it needs.
- **Keep the conflicting rounding rules.** The aggregate calculation is correct for [03.09](../../curriculum/disciplines/03-software-design.md#0309--behavior-preserving-refactoring). A per-line agreement reverses that decision in [06.05](../../curriculum/disciplines/06-production-engineering.md#0605--canary-releases-and-sampling-bias). Ask for the contract before choosing an expected number. In [07.03](../../curriculum/disciplines/07-engineering-organizations.md#0703--team-boundaries-and-interdependence) even identical net totals can conceal disagreement about which month changed.

### Independent review and corrections

Seven more GPT-6.3 Astra reviewers, each on High with a fresh context, examined one discipline and its notebook each. They checked selected primary passages and worked through the examples. The managing editor reconciled their findings across disciplines. These are highlights of the corrections, with the evidence recorded under each linked lesson.

| Discipline | What changed after review |
|---|---|
| [01.01](../../curriculum/disciplines/01-problem-framing.md#0101--requirements-elicitation) | Preserve the population due today. Only earlier locks can delay the same day’s approvals past 16:49. The extra 16:50 import starts after that deadline. |
| [02.04](../../curriculum/disciplines/02-computational-thinking.md#0204--loop-invariants) | A valid heap can retain the wrong values. Explain why the cutoff cannot decrease after a guarded replacement. |
| [03.04](../../curriculum/disciplines/03-software-design.md#0304--design-by-contract) | A reservation that always reports shortage keeps stock nonnegative. State when success is obligatory. |
| [04.02](../../curriculum/disciplines/04-correctness-and-verification.md#0402--test-driven-development) and [04.05](../../curriculum/disciplines/04-correctness-and-verification.md#0405--test-doubles-and-fidelity) | Launching two requests fails to establish overlap. Observe the wait and any early confirmation. Require an explicit outcome on rollback. |
| [05.12](../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0512--linearizability-quorums-and-availability) and [05.13](../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0513--atomic-publication-and-message-delivery) | A conditional operation can complete without winning the claim. A broker can confirm a publication that reached no queue. Name the evidence needed for each promise. |
| [06.02](../../curriculum/disciplines/06-production-engineering.md#0602--resource-isolation-and-overload-control) and [06.08](../../curriculum/disciplines/06-production-engineering.md#0608--software-delivery-performance-measurement) | Capacity equal to arrivals leaves a backlog in place. Incident ticket counts cannot identify the share of deployments spent on unplanned repairs. |
| [07.01](../../curriculum/disciplines/07-engineering-organizations.md#0701--task-divisibility-and-coordination-costs) and [07.05](../../curriculum/disciplines/07-engineering-organizations.md#0705--performance-measurement-and-incentive-effects) | Price the extra hour of schedule margin. Test whether more arrivals or fewer completions explain a growing queue before attributing behavior to a quota. |

The reviewers checked selected passages independently. Some publishers allowed access only through indexed excerpts. In particular, the second reviewer could not retrieve 07/S14. Its two project histories remain illustrative, with no causal estimate. The editors’ notes identify other access gaps. The original source credits remain recoverable in the earlier revision even where the new notebooks use a different page locator or replace a lead.

### Checks on the collection

All 53 original IDs retain a practical question, decision, reasoning, transfer check and evidence. Each points to its own notebook section. The 31 nominated works link to the notebooks that investigated them. The original 96 distinct external addresses remain in the collection, sometimes as leads or with corrected page locators. The revised discipline lists contain 160 distinct external addresses after ignoring fragments and trailing slashes. Different addresses can belong to one work.

A whitespace count from each numbered heading up to its evidence line went from 8,613 to 8,673 across the seven files, an increase of 0.7%. This excludes bibliographies, notebooks and the three cross-discipline cases. The count checks length only.

The computational examples were checked on finite inputs, including all 512 directed graphs on three named tasks with possible self-dependencies. The verification notebook includes runnable Python checks. The matching example was reproduced in pandas 2.2.3. The Go comparison was traced through source. Database interleavings, recovery times and releases are worked examples, without live system trials.

### What still requires evidence

These decisions are editorial. No learner trial establishes that the sequence or time estimates work. Before publication, ask practicing engineers to reason through a changed case without seeing the answer. Record which assumption they changed, what evidence they asked for and whether their decision changed for the right reason. Check edition-specific wording before quoting a book. A companion lecture, implementation or contents page has its own limits.

---

## Earlier discovery and self-reviews

The remaining sections describe the earlier draft. Use the comparative revision above for current decisions.

Each discipline received its own clean context. The first seven discovery drafts used GPT-6.3 Astra at the default reasoning setting. The second round used seven fresh GPT-6.3 Astra agents with reasoning effort explicitly set to **High** for independent source discovery, challenge and revision. The following notes describe that earlier inventory. Its lesson text and original source labels are preserved in Git at `5e662e9`.

| Discipline | What to challenge before expanding the brief |
|---|---|
| [01 · Problem framing](01.md) | Does the proposed intervention address the interval where failure actually happens? |
| [02 · Computational thinking](02.md) | Which workload or hidden cost would reverse the algorithm choice? |
| [03 · Software design](03.md) | Does moving a boundary reduce the knowledge needed by a caller? |
| [04 · Correctness and verification](04.md) | Would the check fail for the right reason on a defective implementation? |
| [05 · Architecture and distributed systems](05.md) | Which assumptions are necessary for the stated guarantee? |
| [06 · Production engineering](06.md) | Would the measurement reveal a customer-visible failure? |
| [07 · Engineering organizations](07.md) | Where is a recommendation conditional on team context or an untested causal claim? |

### Earlier scope questions for 05

The 14 current briefs favor correctness under partial failure. Three useful system-design questions still lack dedicated coverage. Try these as short, optional cases inside the named briefs before expanding the inventory.

| Place | Case for the editor | Starting point |
|---|---|---|
| 05.01 · Capacity | Would an index remove the bottleneck, and what would writes now cost? Compare what each plan reads and maintains. | [Kleppmann and Riccomini, Storage and Retrieval](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch04.html) |
| 05.08 · Freshness | The replica caught up. Why did the reader still get an old address? Trace the cached response and decide who must bypass it. | [AWS, Caching challenges and strategies](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) |
| 05.12 · Authority | After a partition, who can replace the owner? Explore why two disjoint groups cannot each contain a majority and what the election protocol must still enforce. | [Majority Quorum](https://martinfowler.com/articles/patterns-of-distributed-systems/majority-quorum.html) and [Consistency and Consensus](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch10.html) |

These are research leads. Test whether a reader can reason about each new case without an additional lesson. The first candidate to promote is caching because it connects a familiar performance choice to a visible correctness failure.

### Earlier handoff

These drafts still require editorial sign-off. Before publication, verify consequential passages against the correct edition, reconcile scope across disciplines and test each changed case with a practicing engineer. Keep source IDs scoped to their discipline. The 31-book intake list and the works credited in a published section serve different purposes.
