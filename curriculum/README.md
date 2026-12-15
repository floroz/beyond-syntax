# Curriculum · first editorial pass

**53 decision briefs · seven disciplines · 19 briefs in the first release**

Read down the table for the suggested order, or open any discipline independently. The briefs are compact arguments for an editor to develop into essays. Time estimates refer to the eventual learning experience, including practice.

| Discipline | Decision the reader should be able to defend | Briefs | Planned time |
|---|---|---:|---:|
| [01 · Problem framing](disciplines/01-problem-framing.md) | Decide what success means before accepting a proposed solution. | 5 | 50 min |
| [02 · Computational thinking](disciplines/02-computational-thinking.md) | Choose a representation or algorithm that fits the workload. | 7 | 75 min |
| [03 · Software design](disciplines/03-software-design.md) | Decide where to hide a choice so change stays local. | 9 | 100 min |
| [04 · Correctness and verification](disciplines/04-correctness-and-verification.md) | Choose evidence that could reveal the suspected defect. | 5 | 55 min |
| [05 · Architecture and distributed systems](disciplines/05-architecture-and-distributed-systems.md) | Place boundaries and make defensible promises under failure. | 14 | 175 min |
| [06 · Production engineering](disciplines/06-production-engineering.md) | Decide when to release, pause, isolate or recover. | 8 | 95 min |
| [07 · Engineering organizations](disciplines/07-engineering-organizations.md) | Choose who owns a decision and how coordination will work. | 5 | 50 min |

## Follow one idea across disciplines

- **Can we trust this word?** 01.02 asks who owns the meaning of “closed.” 05.02 asks how to translate between models. The first is a conversation about policy, the second is a design decision about identity.
- **How do we change old software safely?** 03.08 locates a place to substitute behavior. 04.03 asks whether an observed result is a requirement. 03.09 separates structural changes from a behavior fix.
- **Why did the queue grow?** 01.03 models accumulation. 05.11 shows how retries can multiply arrivals. 06.02 limits the blast radius of overload. 07.05 examines incentives that change what enters a queue.
- **Is the release process improving?** 06.08 asks what a service's measurements support. 07.05 asks how a management target changes behavior.

## Editorial status

The inventory is a starting hypothesis. Each source ID is local to one discipline. Scenarios and numerical inputs are teaching examples unless explicitly sourced. Consult the source notes before attributing an idea. A publisher description establishes subject coverage only. No full-text synthesis of all 31 books is claimed.

The [review notes](../research/reviews/README.md) identify evidence limits and topics competing for space. The [research workflow](../research/orchestration.md) explains how to commission independent revisions. Keep the final essays and their interactive treatments separate from this collection.
