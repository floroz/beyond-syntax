# Beyond Syntax · curriculum

**[Start the systems journey](journey/README.md)** · [Follow a four-week route](journey/month.md) · [Try the closing incident](journey/reopening.md)

A customer asks for the last room. What should the service promise in its first reply? What has to keep working to honor that promise when two people ask at once, a payment goes missing or a release goes wrong?

The current curriculum follows those decisions through **41 lessons and a closing incident** in six disciplines. Choose a discipline for a problem you're facing, or use the journey to browse the full sequence. The percentages describe the intended share of editorial effort. They do not set lesson counts or time limits.

| Discipline | Share | Start with this question |
|---|---:|---|
| 1 · [Software Architecture and Design](journey/architecture/README.md) | 15% | Which code is allowed to promise a room? |
| 2 · [Concurrency and Execution](journey/concurrency/README.md) | 10% | What can a second request do while the first one waits? |
| 3 · [Data Systems](journey/data/README.md) | 15% | Where can all writers agree, and what will the report count? |
| 4 · [Performance and Scalability](journey/performance/README.md) | 15% | What keeps useful work from finishing on time? |
| 5 · [Distributed Systems](journey/distributed/README.md) | 20% | What can you promise about work that continues elsewhere? |
| 6 · [Reliability and Production Engineering](journey/reliability/README.md) | 25% | What can stay open, and which promises still need repair? |

The [36 original topic groups](discovery/topics/README.md) become 41 lessons where one comparison would hide a second decision. In distribution, acknowledging a webhook differs from advancing a consumer's position, and electing a leader differs from stopping a former writer. In production, copying live data, switching owners and rolling back each get a separate test. So do restoring records and reconciling outstanding work.

The [evidence register](../research/extensions/README.md) records what each comparison can support today. These are lesson designs awaiting trials with practicing engineers. The route and the time it takes remain untested.

---

## Earlier curriculum · seven disciplines

The following index preserves the previous sequence, lesson IDs and release proposal for reference. Its estimates and numbering apply only to that edition.

**53 decisions across seven disciplines** · The proposed first release covers the 19 decisions in 01 and 05.

Begin with a failure you can describe. What should have happened, which rule would have prevented the failure, and how would you know the rule held? Each brief asks you to choose, trace the consequences and try again when one fact changes.

Read down the table for the full sequence or start with a decision you face. Times are planning estimates including practice.

| Discipline | Decision the reader should be able to defend | Briefs | Planned time |
|---|---|---:|---:|
| [01 · Problem framing](disciplines/01-problem-framing.md) | Decide what success means before accepting a proposed solution. | 5 | 50 min |
| [02 · Computational thinking](disciplines/02-computational-thinking.md) | Choose a representation or algorithm that fits the workload. | 7 | 75 min |
| [03 · Software design](disciplines/03-software-design.md) | Decide where to hide a choice so change stays local. | 9 | 100 min |
| [04 · Correctness and verification](disciplines/04-correctness-and-verification.md) | Choose evidence that could reveal the suspected defect. | 5 | 55 min |
| [05 · Architecture and distributed systems](disciplines/05-architecture-and-distributed-systems.md) | Place boundaries and make defensible promises under failure. | 14 | 175 min |
| [06 · Production engineering](disciplines/06-production-engineering.md) | Decide when to release, pause, isolate or recover. | 8 | 95 min |
| [07 · Engineering organizations](disciplines/07-engineering-organizations.md) | Choose who owns a decision and how coordination will work. | 5 | 50 min |

## Where the answer changes

**Who disappeared from the count?** In [01.01](disciplines/01-problem-framing.md#0101--requirements-elicitation), delaying approvals can improve the success rate for items approved on time. In [06.01](disciplines/06-production-engineering.md#0601--service-level-objectives-and-error-budgets), a gateway rejects requests before they reach the application dashboard. In both cases, follow the people who were owed a result before calculating the rate.

**When is the same calculation wrong?** In [03.09](disciplines/03-software-design.md#0309--behavior-preserving-refactoring), two fees of 0.005 must be added before rounding. In [06.05](disciplines/06-production-engineering.md#0605--canary-releases-and-sampling-bias), a different customer requires rounding each converted line first. Both versions can pass their own tests. Use [04.03](disciplines/04-correctness-and-verification.md#0403--characterization-testing-and-seams) to distinguish the result the old system produced from the result the agreement requires.

**Will adding people finish the work sooner?** In [02.05](disciplines/02-computational-thinking.md#0205--topological-ordering), a valid order tells you what can start. In [07.01](disciplines/07-engineering-organizations.md#0701--task-divisibility-and-coordination-costs), work that can start may still wait for the same reviewer. Check which dependency sets the finish date before dividing tasks.

**Can a successful save still surprise the reader?** A revision check in [05.06](disciplines/05-architecture-and-distributed-systems.md#0506--optimistic-concurrency-control) stops one editor from overwriting another. It says nothing about the next read. In [05.08](disciplines/05-architecture-and-distributed-systems.md#0508--replication-lag-and-read-your-writes), compare what a replica has applied with what the cache returns. In [05.12](disciplines/05-architecture-and-distributed-systems.md#0512--linearizability-quorums-and-availability), change the promise from seeing your own edit to excluding every competing claim.

**What happened to the work?** Count arrivals and departures in [01.03](disciplines/01-problem-framing.md#0103--stocks-and-flows). Retries in [05.11](disciplines/05-architecture-and-distributed-systems.md#0511--retry-amplification-and-overload) can create demand without another customer. A queue limit in [06.02](disciplines/06-production-engineering.md#0602--resource-isolation-and-overload-control) can move unfinished work out of sight. A target in [07.05](disciplines/07-engineering-organizations.md#0705--performance-measurement-and-incentive-effects) can change which work people choose to finish.

## Put the decisions together

Try the [three worked cases](cases.md). Can you release invoices after every row matches? Can a rule that only observes traffic interrupt service? When can a recovered database serve customers again? The cases combine decisions from all seven disciplines. They add no prerequisite lessons.

## Evidence and scope

The scenarios and figures are teaching examples unless a source is named. The [source library](../research/sources/README.md) records the passages consulted, alternative interpretations, derived results and access limits. Source labels such as S1 restart within each discipline. The [editorial review](../research/reviews/README.md) explains the sequence and what still needs testing. These are research briefs for future essays.
