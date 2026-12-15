# What comparison with the first collection changes

Phase 2 coordinator's record · 15 December 2026 · Keep separate from specialist assignments

The [independent map](map.md) and [deliberation](deliberation.md) were committed in `53c2cc3` before opening the [archive record](../../orchestration.md). I then compared the [earlier disciplines](../../../curriculum/README.md), every decision brief, the [combined cases](../../../curriculum/cases.md) and the [review](../../reviews/README.md), consulting the [source library](../../sources/README.md) selectively. Git showed no changes to the curriculum, reviews, reading list or source library relative to snapshot `a07354caa075b05d494f0f93e8bcf2cb091e36fe`. The identifiers below refer only to that collection.

This is an editorial comparison of questions and reasoning. Earlier scenarios count as challenges to the map. They supply no new empirical observations. The underlying bibliography has not been reverified. For example, [05's notebook](../../sources/05/README.md#0509--which-cost-changes) distinguishes book openings, a routing example and a separate index model. The [earlier review](../../reviews/README.md) flags partial access and an unavailable replication source in 07. Preserve those limits. No book, platform guarantee or estimate acquires independent support by appearing here.

## Changes to the remit

**A. Separate defining the problem from enabling human action.** The independent map started too late when it assumed someone had already decided which fact to request. An accurate answer to the wrong question can still exclude the people owed a result. The collisions in 01 and 05 show that competing owners can intend different things by the same label. Treat problem definition and domain modeling as a discipline, including deciding to do less or nothing. Give human interaction its own remit. The independent critic had already supplied a separate test for it. Even a settled rule and a correct record leave operation, recognition and correction open. Recombine only if one investigation can reliably answer both from the same observations.

**B. Make the design of change explicit.** The independent design case mostly addressed disclosure. The earlier cases ask which parts must change together, whether identical code represents one rule and whether a shared interface actually removes a dependency. Keep the competing positions on small functions, explicit description and duplication live. Require the next change that would distinguish them. Keep architecture visible through decisions about logical responsibility, placement and operation. An umbrella covering all distributed mechanisms would hide which decision changed.

**C. Ask about placement before and after the first split.** The independent resource cases compare cost across known boundaries. They largely take the boundaries themselves as given. Extend performance and capacity to responsibility for where work and state run. Pair with design, concurrency and recovery wherever moving them alters a promise. A change in placement that helps one path can hurt another. Test whether a separate discipline is needed when choices about locality, isolation and failure repeatedly lack an owner even after this extension. The [sharding test](#would-we-know-when-to-shard-a-database) explains why.

**D. Protect the proof behind the convenient case.** Include growth, invariants, safe discarding of work and the conditions under which an operation must succeed. In stateful systems distinguish what others may observe, who can still act, what must eventually happen and what happens if a required participant is absent. A proof about a completed state can miss indefinite refusal or a later stale action. The case for these questions is stronger than the case for preserving a prescribed set of algorithms or protocols.

**E. Follow the evidence into production.** Make the decision to act under uncertainty explicit, including how to choose between pausing, continuing and recovering. Trace what actually ran, which people and attempts were eligible, and which work remained outstanding. Distinguish an observed behavior from a promised one, and service restoration from acceptable loss of history. An alert formula or a delivery ratio is one possible instrument.

**F. Retain the contested human responsibility independently for inquiry.** A reviewer cannot necessarily commit a team, stop a rollout or repair the result. Bring attention, interdependence, incentives and delegation into the question of who can act. Treat displaced work as a hypothesis that competes with a changed workload. The earlier examples sharpen the decision without supplying the comparative evidence the discovery reports lacked. Reassess independent standing after seeing that evidence.

The remaining distinctions survive. Keep local execution visible even in a single-threaded program. Keep authority and later data use distinct from admitting a particular operation. Keep uncertain communication distinct from concurrent histories. The prior collection gives relatively little attention to accessibility, value lifetimes, permission after the initial interaction and empirical selection beyond the service boundary. Narrowing the new work to that inventory would lose these independently supported choices.

## Brief-by-brief comparison

**Rediscovered** means the independent record already distinguishes the central choice, possibly through a different example. **Extend** identifies a decision the map missed or left too implicit. **Defer** limits the standing of a particular technique, metric or example. A transfer argument can survive a deferral. Letters refer to the changes above.

### [01 · Problem framing](../../../curriculum/disciplines/01-problem-framing.md)

The strongest omission. Human capabilities and evidence quality left no clear home for challenging the requested intervention itself.

| ID | Judgment after comparison |
|---|---|
| 01.01 | **Extend A.** Count everyone owed an outcome before optimizing one interval. A faster import may move delay before approval. Compare a narrower change with leaving the schedule alone. |
| 01.02 | **Extend A.** A notice can be sent while money remains owed. Identify who can establish each fact and who sets the archival policy. |
| 01.03 | **Rediscovered.** Spare capacity governs clearing a backlog. Extend the accounting to returns and exits that leave the original person waiting. C, E. |
| 01.04 | **Rediscovered.** Identity depends on scope. Add the independent challenge that one candidate can still be the wrong entity. A. |
| 01.05 | **Extend A.** Trade repeatability and breadth against a deadline without quietly shortening required history. Preserve evidence before the options expire. |

### [02 · Computational thinking](../../../curriculum/disciplines/02-computational-thinking.md)

The independent sort case is too narrow to carry reasoning about general growth and proof alone. A predetermined survey of named methods would overcorrect.

| ID | Judgment after comparison |
|---|---|
| 02.01 | **Rediscovered.** The output contract determines whether tied inputs can be discarded. Extend the test to independent partial results merged in a different order. D. |
| 02.02 | **Extend D.** Distinguish how operation counts grow from the fixed startup cost that might still decide a deadline. |
| 02.03 | **Extend C, D.** Compare representation under the actual mix of exact lookups, ranges and updates. A cheap probe can be repeated over an enormous empty domain. |
| 02.04 | **Extend D.** Proving a container stays valid leaves the relation between survivors and rejected inputs open. Ask what must hold after every step. |
| 02.05 | **Defer** a required graph traversal. Keep prerequisite order versus permission to start partial work. Dependencies alone cannot price a scarce reviewer. D, F. |
| 02.06 | **Defer** a required path algorithm. Reopen for a documented decision where the objective, accumulated state or right to stop changes the chosen route. D. |
| 02.07 | **Defer** a required dynamic programming case. Keep the question of when two apparent subproblems differ because a scarce option was consumed. D. |

### [03 · Software design](../../../curriculum/disciplines/03-software-design.md)

Keep the disagreements about maintenance. The missing evidence is how later changes affect readers, callers and maintainers. A pattern name cannot settle that.

| ID | Judgment after comparison |
|---|---|
| 03.01 | **Rediscovered.** Hide a supplier detail until it changes what a consumer needs to distinguish. B. |
| 03.02 | **Extend B.** Naming smaller operations may help comprehension. Shared hidden flags may force readers to reconstruct the whole transition anyway. Compare both tasks. |
| 03.03 | **Extend B.** Two policies can match today and diverge tomorrow. Two different checks can also encode one rule inconsistently. Test both directions before sharing code. |
| 03.04 | **Extend D.** Place a precondition with someone who can keep it true. Require successful service when conditions hold, since universal refusal also protects stock. |
| 03.05 | **Rediscovered.** Compare two conforming responses against one caller. Keep the question of what must be documented when the type leaves both legal. B. |
| 03.06 | **Defer** the named strategy pattern. Keep the point at which a policy changes the number or timing of results and defeats substitution. B. |
| 03.07 | **Extend B.** Distinguish an incidental logging dependency from recording that must succeed for issuance to count. |
| 03.08 | **Extend B, E.** Find a controllable point that reaches every effect before observing legacy behavior. A substitute can miss a direct path. |
| 03.09 | **Extend B, E.** Separate preserving old results from authorizing a policy change. Historical reproduction can remain necessary after new calculations change. |

### [04 · Correctness and verification](../../../curriculum/disciplines/04-correctness-and-verification.md)

Discovery recovered the central evidentiary question and extended it to experiments. Retain the effort to construct a defect that a plausible check misses.

| ID | Judgment after comparison |
|---|---|
| 04.01 | **Rediscovered.** A familiar input set can miss the relevant failure. Select a new point by predicting what a faulty implementation would accept. E. |
| 04.02 | **Defer** any prescribed development order. Retain evidence that the regression check failed for the claimed reason and distinguishes the next plausible defective repair. E. |
| 04.03 | **Extend E.** Multiple policies can explain the same old output. Choose a distinguishing input and independently establish which behavior clients are owed. |
| 04.04 | **Rediscovered.** The assertion and the input population can each conceal the defect. Sortedness, multiplicity and stability answer different questions. D, E. |
| 04.05 | **Extend E.** Select realism according to the disputed mechanism. A serialized substitute cannot demonstrate overlap, and one occupied seat cannot count confirmations. |

### [05 · Architecture and distributed systems](../../../curriculum/disciplines/05-architecture-and-distributed-systems.md)

This grouping spans different judgments. It gave unusually close attention to partial failure yet started its partitioning case after the first split. Keep architecture as an explicit comparison of what belongs together, what must operate separately and what can still be guaranteed afterward.

| ID | Judgment after comparison |
|---|---|
| 05.01 | **Rediscovered.** Queue acceptance and timely completion differ. Extend the contract to a population, load, time and acceptable failure. A, C. |
| 05.02 | **Extend A.** A payer and a person entitled to support need different identities even inside one application. |
| 05.03 | **Extend B.** Hiding a record behind an interface can leave a live session dependency. Compare upfront values with a conditional lookup under equal freshness requirements. |
| 05.04 | **Extend B, D.** Judge the proposed transition, since renewal and borrowing can start from the same count. Use a simple function while the rules remain independent. |
| 05.05 | **Extend B, C.** An independent deployment can still compete for the same storage. Compare isolating the actual resource with splitting a frequently co-changing rule. |
| 05.06 | **Rediscovered.** A condition checked before mutation can expire. Ask who advances the revision and who preserves the losing draft. D. |
| 05.07 | **Rediscovered.** A stable view can admit a joint result with no serial explanation. Retain the scope of participating writers and retry costs. D. |
| 05.08 | **Extend D.** A delayed cache fill can outlive replica lag. A lower bound sufficient for an editor can still miss a later revocation. |
| 05.09 | **Extend C.** Diagnose whether distributing state helps at all. Compare routes against the hottest indivisible key, query locality, migration and operation. |
| 05.10 | **Rediscovered.** Loss of a reply and intentional duplication require preserving intent. Discovery adds divergent response and expiry contracts. |
| 05.11 | **Extend C.** Retry policy changes demand even when repeats are safe. Account for nested attempts and work continuing after the caller leaves. |
| 05.12 | **Extend D.** An overlapping vote need not prohibit incompatible promises. Test the decision enforced by the participant in common and what remains possible in isolation. |
| 05.13 | **Extend D, E.** Trace durable intent, actual routing and the recipient's effect separately. Define what each acknowledgment proves before choosing publication machinery. |
| 05.14 | **Extend D.** A compensating action can itself fail, cost money or follow an unknown outcome. Reconstruct the commitment before trying to cancel it. |

### [06 · Production engineering](../../../curriculum/disciplines/06-production-engineering.md)

Production is where many obligations meet. The independent map needed a clearer account of deciding whether to intervene while evidence is incomplete.

| ID | Judgment after comparison |
|---|---|
| 06.01 | **Extend E.** Trace early rejections into the denominator. The policy that pauses releases needs its own justification even with a correct measure. |
| 06.02 | **Extend C.** An empty waiting queue can coexist with occupied workers. Identify scarce in-flight capacity, limits shared downstream and the cost of reservations. |
| 06.03 | **Extend F.** Separate permission from independence. A second account can carry the same person's decision. Ask whether approval still covers the exact action taken. |
| 06.04 | **Extend E.** Establish which build actually ran on the target and what was tested. Keep broad supply-chain claims pending direct evidence. |
| 06.05 | **Rediscovered.** More observations cannot rescue an absent subgroup. The conflicting rounding rules in 03.09 and here also require checking whose contract applies. E. |
| 06.06 | **Extend E.** Fast failures can improve a latency summary. Ask which affected population warrants interruption and whether the proposed response can help. |
| 06.07 | **Rediscovered.** Recovery must account for surviving history and actual service. Extend the check to continuity of evidence through a timed restoration. E. |
| 06.08 | **Defer** a prescribed set of delivery metrics. Keep the effect of repair work on the denominator and competing explanations for a changed ratio. E, F. |

### [07 · Engineering organizations](../../../curriculum/disciplines/07-engineering-organizations.md)

The earlier breadth challenges an overly narrow focus on review. Its scenarios also invite causal claims that observational evidence alone cannot bear.

| ID | Judgment after comparison |
|---|---|
| 07.01 | **Extend F.** Count onboarding and scarce review time. An earlier finish may consume more labor than the extra margin warrants. |
| 07.02 | **Extend F.** A rotation may move interruptions to the same specialist. Include concentration of knowledge and the urgent work that cannot wait. |
| 07.03 | **Extend A, F.** Distinguish routine handoffs from a real disagreement about what each period means. Identical total results can conceal it. |
| 07.04 | **Extend F.** Convening a meeting, committing staff and stopping exposure involve different decision rights. Investigate who can exercise each and when authority returns. |
| 07.05 | **Extend F.** A target can change what work gets done or simply coincide with more arrivals. Compare the flows and affected people before inferring motivation. |

The [combined cases](../../../curriculum/cases.md) sharpen the same changes. A one-to-one pairing of missing identifiers still lacks evidence of identity (A). A nominally observational change can still consume scarce execution capacity (C, E). Choosing a primary and establishing which history survives remain separate judgments (D, E). The last case and discovery draw on the same GitHub account.

## Would we know when to shard a database?

The user's question challenges both maps. The earlier [05.09](../../../curriculum/disciplines/05-architecture-and-distributed-systems.md#0509--partitioning-indexes-and-workload-skew) starts with data already split. The independent map makes bottlenecks and recovery visible but never directly asks whether to distribute state. The missing decision is when a new operating burden buys enough relief to justify crossing that boundary.

Here is an invented comparison for testing the remit. These are assumptions and arithmetic, with no product-specific performance claim or recommended trigger.

**State the obligation.** Suppose a single store serving device readings must sustain 4,800 new readings per second during a peak while returning each device's most recent readings within an agreed delay. Preserve accepted writes, duplicate handling and the existing per-device ordering rule. Ask how long the peak lasts, how much delay is tolerable and what happens as history grows. A brief burst with permitted catch-up and a growing daily deficit are different problems.

**Find the limiting work.** Compare arrivals, completions, queue age, read plans, waits and storage use at peak and during maintenance. Inspect the distribution by device and tenant. Try to make the symptom disappear in a representative comparison by changing one cause. If a scan dominates, compare a better access path including the extra write and storage cost. If readers contend with writers, compare moving eligible reads under the same freshness requirement. If old data drives the limit, test permitted retirement. Compare a larger single store and simpler batching under the same durability and failure conditions. A replica carrying every write is a different proposal from dividing the writes.

**Make a falsifiable case for division.** Suppose the best affordable single-store experiment that meets the other constraints sustains only 3,000 completions per second. A steady 60-second peak from empty adds `(4,800 − 3,000) × 60 = 108,000` pending writes if none expire or get rejected. With 1,200 arrivals per second afterward, drain takes another 60 seconds at the assumed rate. If the delay is allowed and the queue is durable, the gap alone need not justify a split. If acknowledgments require completed writes within seconds, inspect the oldest waits against that promise.

Two separately provisioned destinations with the same tested limit could each see 2,400 writes per second under a perfect split. One device sending 3,400 per second rules out that relief for any design keeping its writes together on such a destination. Even infinitely many additional destinations would leave that one overloaded. Splitting a device's events might help writes at the cost of combining multiple sources for the common read and reestablishing ordering. A shared storage limit could defeat both schemes. Replaying a measured peak with real key frequencies, background work and a destination unavailable would test the premises. Averages alone cannot.

**Price the decision over its lifetime.** Compare capacity and operational labor with the cost of routing, changing the partition key, cross-boundary queries and uniqueness checks, rebalancing, and supporting partial failures. During a live move, which owner may accept each write? What prevents an older copy from replacing a newer value? Can an interrupted move resume, and how would someone prove a restore includes every range? Who responds when an owner is unavailable? A system that meets the peak only by dropping one of these obligations has changed the offer.

The case for sharding strengthens when a durable limit survives simpler remedies, the measured distribution admits a workable split, and verification under movement and failure leaves enough benefit to cover continuing cost. It weakens when a cheaper change meets the same promise, one indivisible item dominates, or the common operation loses the locality it needs. A placement requirement independent of throughput could justify division for other reasons. That would be a different comparison.

This test changes the questions forwarded under C. It does not settle a real deployment decision. A future empirical inquiry would need a documented first split or a decision against it, comparable workload traces, options actually available, ongoing costs and observations capable of reversing the choice.
