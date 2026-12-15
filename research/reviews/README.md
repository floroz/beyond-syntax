# Research review · December 2026

Each discipline received its own clean context. The first seven discovery drafts used GPT-6.3 Astra at the default reasoning setting. The second round used seven fresh GPT-6.3 Astra agents with reasoning effort explicitly set to **High** for independent source discovery, challenge and revision. The discipline files contain the revised drafts. These notes record evidence limits and next editorial decisions.

| Discipline | What to challenge before expanding the brief |
|---|---|
| [01 · Problem framing](01.md) | Does the proposed intervention address the interval where failure actually happens? |
| [02 · Computational thinking](02.md) | Which workload or hidden cost would reverse the algorithm choice? |
| [03 · Software design](03.md) | Does moving a boundary reduce the knowledge needed by a caller? |
| [04 · Correctness and verification](04.md) | Would the check fail for the right reason on a defective implementation? |
| [05 · Architecture and distributed systems](05.md) | Which assumptions are necessary for the stated guarantee? |
| [06 · Production engineering](06.md) | Would the measurement reveal a customer-visible failure? |
| [07 · Engineering organizations](07.md) | Where is a recommendation conditional on team context or an untested causal claim? |

## One scope decision before writing 05

The 14 current briefs favor correctness under partial failure. Three useful system-design questions still lack dedicated coverage. Try these as short, optional cases inside the named briefs before expanding the inventory.

| Place | Case for the editor | Starting point |
|---|---|---|
| 05.01 · Capacity | Would an index remove the bottleneck, and what would writes now cost? Compare what each plan reads and maintains. | [Kleppmann and Riccomini, Storage and Retrieval](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch04.html) |
| 05.08 · Freshness | The replica caught up. Why did the reader still get an old address? Trace the cached response and decide who must bypass it. | [AWS, Caching challenges and strategies](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) |
| 05.12 · Authority | After a partition, who can replace the owner? Explore why two disjoint groups cannot each contain a majority and what the election protocol must still enforce. | [Majority Quorum](https://martinfowler.com/articles/patterns-of-distributed-systems/majority-quorum.html) and [Consistency and Consensus](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch10.html) |

These are research leads. Test whether a reader can reason about each new case without an additional lesson. The first candidate to promote is caching because it connects a familiar performance choice to a visible correctness failure.

## Handoff

These drafts still require editorial sign-off. Before publication, verify consequential passages against the correct edition, reconcile scope across disciplines and test each changed case with a practicing engineer. Keep source IDs scoped to their discipline. The 31-book intake list and the works credited in a published section serve different purposes.
