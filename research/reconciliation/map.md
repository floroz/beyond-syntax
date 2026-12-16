# Which decision would we otherwise get wrong?

Independent reconciliation · Phase 2 · 15 December 2026

A green test turns red after a language upgrade. Do we fix the code, fix the test or hold the upgrade? In the Go team's example, each subtest was supposed to check a different number. They had all been checking the final even number. In another program the new behavior really did break a requirement. A utility used during a crash could no longer meet its ban on allocation. Rewriting that loop to share a variable deliberately was appropriate. The same migration produced good reasons to remove sharing and to preserve it.

Those are the team's accounts, with a [preview](../discovery/sources/loop-preview.txt), [proposal passage](../discovery/sources/loop-proposal.txt) and [release record](../discovery/sources/loop-release.txt). An engineer looking at the failure needs three different kinds of evidence. Which location does the callback read? Which inputs did the assertion examine? Who can switch semantics together? None of those answers entails the others.

That distinction drives this map. A **discipline** is a recurring responsibility with a characteristic way to establish where a choice fails. A **principle** travels if it can change a second decision and we can say exactly where the analogy ends. A familiar concept can be the best starting point. For example, take the claim that a snapshot is safe and look for the cases where it hides a concurrent decision or retains information beyond its useful life.

## How to read the evidence

[P](../discovery/practice.md) and [F](../discovery/principles.md) refer to the practice and first-principles returns respectively. P4 means E4 in the former. Their evidence notes give primary links, locators, scope and access. Use the [lead's corrected locators](../discovery/README.md#lead-checks-and-locator-addendum) for P4 and P10 and the [preserved passages](../discovery/sources/README.md) where available. Overlap on Go, PostgreSQL, Amazon, GOV.UK names, SQLite and GitHub often means two readings of one source. It adds interpretive depth without adding independent observations.

Descriptions of what authors did, reported or specified below are drawn from those records. The grouping, comparisons, alternative designs and conditions for changing course are editorial inferences unless attributed. We have no representative frequency estimates, independent replications or demonstration of learning transfer. The value judgment here favors mistakes that survive ordinary checks, impose lasting costs on others or can be prevented by a relatively cheap distinction in everyday work.

## Provisional disciplines

### Domain modeling and human interaction

Can the person supply the fact we require, recognize the outcome and correct it? GOV.UK reports fewer validation errors when a service accepted month names. That speaks to notation. Someone who remembers only the month still lacks the day. If a day determines eligibility, seek corroboration or defer that decision. If month precision suffices, preserve it and spare people invented dates. Check later corrections and people who abandon the task as well as errors at entry. P1–3, F3.

Even exact data can fail in use. GOV.UK's search developer chose a second persistent count over dividing a template, accepting a possible mismatch between reading orders. Observe people switching between speech and sight before treating that concession as harmless. Two changed lists can have the same count. Announcing the full list after every filter change burdens someone trying several filters. F1–2 document historical decisions, with no follow-up result for the count. Omitting either the meaning of the field or the means of acting on it would let a valid record stand in for a successful task.

### Algorithms and data representation

Which transformation preserves the required result, and how does its work grow with the input? Reversing the run `3a, 3b, 2c` yields `2c, 3b, 3a`. A sortedness check passes. A promise to preserve tie order fails. CPython 3.12.0 used strictly decreasing runs for simple reversal. Handling tied groups separately could exploit longer runs at extra cost. Measure the distribution of ties and moves if that cost matters. Under a weaker contract the original counterexample disappears. P4.

The same account shows why testing powers of two missed awkward merges at length 2,112. Ask how much work the representation forces even with perfect execution. Without this responsibility, teams can tune a routine that must revisit too much data or benchmark away a rare wrong answer. A bound on comparisons leaves the actual cost of comparisons, copying and storage open.

### Program execution and resource lifetime

Which value, location or resource does later work own, observe or release? In the Go case, executing callbacks sequentially after a loop can expose the same location to every callback. No race is necessary. A separate variable per iteration helps when the consumer needs the selected value. A shared location is useful when it really needs current state. Trace the referenced objects too. A new variable holding an old pointer leaves the target shared. P14–15, F8–9.

Omission would invite adding synchronization to deterministic aliasing or treating allocation as merely a speed concern in that crash utility. Seek independent evidence on cancellation and cleanup, where the question is who still owes completion after the caller leaves. Those mechanisms have thinner support here than variable identity. Reconsider the breadth of this discipline if the only evidence remains a single language transition.

### Software design and dependencies

Which decision can change behind a boundary, and what must clients still be able to do? Go's error guidance contrasts a caller's reader with a private database. Passing a reader error through can let its owner act. For a lookup promising a distinction between absence and service failure, a stable application condition can keep that distinction while permitting storage replacement. It costs translation, documentation and tests. A deliberately thin database adapter may be better off exposing the original condition. Inspect actual branching in clients before withdrawing even an accidental promise. P5.

A second test is whether a common abstraction forces unrelated changes together. Fossil can keep type-specific lookups near their consumers even if a future transport needs batching underneath. P6/F10 support the local design. The remote version is a conjecture. Without a design discipline a performance fix can dictate module ownership for years. Ask when removing an abstraction or recombining components reduced the work of change, including the cost to the next maintainer. The reports lack a longitudinal comparison.

### Concurrency and coordination

Which combinations of valid actions must we prevent, and what may observers see while they disagree? In PostgreSQL 17's example each transaction copies the sum of one group into the other. The starting sums are 30 and 300. If the first copy is 30, the second must be 330 in a serial execution. If the first is 300, the second must also be 330. Copying 30 and 300 together defeats both explanations even though the writes target different rows. A stable snapshot can allow this. Serializable participation can force a retry. A shared guard can simplify the argument when every writer uses it, at the price of queuing there. P7/F7.

Figma's reported check for cycles after concurrent moves makes another distinction visible. A server can reject the move yet clients can briefly lose sight of objects. A later algorithm proves convergence, acyclicity and parent uniqueness under its assumptions, allowing forests and retaining history for reconsideration. It leaves continuous visibility and acceptable cost open. Offline work makes waiting for the server less attractive. It does not retroactively give the 2019 team a later result. F5–6. Without this discipline individual success would pass for collective correctness, and an implementation choice could pass for a mathematical necessity.

### Communication and uncertain outcomes

What can a participant safely do after hearing nothing? A known transaction abort justifies trying the database work again under the right conditions. A lost reply can follow a committed creation. Identical parameters might also describe two machines the caller wants. Amazon describes retaining caller intent and validating reuse. A natural identifier plus authoritative read-back may cost less if it resolves whose request succeeded, including after deletion. If it cannot, the service or the caller must keep more history or accept manual reconciliation. P7–10, F4.

Even with operation identity, replaying a stored response and resuming partial work are distinct contracts. Compare Stripe's documented v1 and v2 behavior within each version's scope and window. Do not equate pruning eligibility with an exact time of deletion. Without this discipline, proving that local writes serialize could license repeating an external effect. Check the recipient and the late retry after a resource disappears. Nothing in a local proof answers either.

### Performance and capacity

Where is time spent and which work accumulates under demand? Fossil's in-process trace weakens the case for changing many queries purely on count. With serial remote trips dominating the same result, batch by type and check whether larger transfers or memory now dominate. Meta's account of expanding Android compilation profiles raises a similar trade between faster starts and pressure on some devices. P6/F10, P11. Neither case supplies a universal threshold.

A recovery estimate is a different cost question. With 60,000 equal jobs, 1,000 completions per second and 900 arrivals, clearing the excess takes 600 seconds. At 990 arrivals it takes 6,000. Divide by the remaining capacity only while rates hold, work persists and completions exceed arrivals. F11 and P18 describe changing demand, expiry and partner limits at GitHub. The arithmetic is illustrative, drawn from F's derivation. Omitting capacity reasoning hides work shifted to someone else's queue. Seek evidence on sustained overload and admission decisions beyond one recovery.

### Authority and information flow

Which party may act on which resource, in what context, for how long and for whose purpose? A selected photo can support an immediate upload. Resumption may justify continued access, renewed selection or a separate copy. Compare failed resumptions with the cost of persisting access and the obligation to delete copies. Revoking the original grant alone cannot recall a copy already made. P12. Local telemetry, approved upload and publication likewise call for distinct decisions. P13.

WebKit described narrowing cross-site access, then later broadening the reach of an approval within a page in a beta design. F12 documents the compatibility pressure and scope changes. It does not establish informed consent or today's behavior. A grant too small for a coherent task can also hurt people who cannot repeat it easily. Omission leaves no direct challenge to a useful, reliable action taken on someone else's data. Seek evidence beyond cooperative use, especially denial, revocation and secondary disclosure.

### Verification, diagnosis and empirical judgment

Could this observation have come from the failure we think it excludes? Inspect the inputs reaching the Go assertion. For crash safety, interrupt storage work and examine what survives reopening. A mutated optimization can produce unchanged outputs, so a correctness assertion alone may see nothing. SQLite describes investing in systematic fault simulation under unusual persistence risks. A small, reversible change may warrant only a targeted failing case. P14–16, F8–9.

The same doubt applies to which people reach a metric. Microsoft reports that excluding highly engaged participants in one variant reversed an experiment's apparent direction. F13. Even balanced totals can hide selective loss. Remove the highest value from one group and an ordinary value from the other. Equal counts remain compatible with unequal distortion. Reconstruct selection before collecting more of the same observations. Dropping this specialty would leave every other discipline free to validate itself with a measure its own failure can defeat. A sound comparison still cannot decide whether engagement benefits users.

### Delivery and recovery

Which intermediate states can we live in, and which actions remain available from each? Stripe reports duplicating writes, backfilling, comparing reads and transferring write responsibility during an online migration. A snapshot plus a reliable ordered change stream could shift effort out of the write path if it covers the copy interval and can catch up. That alternative's availability at Stripe is unknown. A maintenance pause wins simplicity only if interruption is allowed. Inspect dormant records and concurrent deletions before trusting comparisons of active reads. P17 leaves race repair open.

GitHub found writes unique to each site. A quick switch back made sense only if both histories could be preserved or the loss explicitly accepted. Restoring connectivity did not resolve expired notifications or partner overload. P18/F11. Omission turns rollback into a claim about executable code alone. Keep planned and forced transitions together while the decisive evidence is what state survives each step. Separate incident response if cases turn chiefly on triage and coordination under uncertainty even with state recovery settled.

### Engineering collaboration and responsibility · contested

Hold the patch, interface and tests fixed. The reviewer who knows the code best may also share the assumption most worth questioning. Should this change go to that person, an independent reader or both? In Google's anonymous-author study, reviewers correctly guessed authorship in 76.6% of the analyzed ordinary reviews and 4.6% of the readability reviews. Review type was not randomized. Guessability tests one proposed mechanism. It establishes neither equity nor defect detection. P19.

P argues for independent standing. F points to the limits of organizational evidence. Keep a narrow investigation into who has context, can challenge a decision, can accept residual risk and will own the correction. A second review could add delay and lose the context needed to spot a defect. Compare the work caught or missed, access to clarification, waiting and whose objections changed the decision. Investigate concentration of knowledge over time. Without this remit, an impeccable technical argument might assume someone has the time and authority to act on it. Fold the question back into other disciplines if changing responsibility repeatedly affects only cost and leaves the decision and means of checking it unchanged. One study cannot justify a general theory of teams.

## What travels across the boundaries

These are ways to reason from an unfamiliar case. They should also expose a reason to do less.

| Principle and check | Transfer that changes a decision | Where it stops |
|---|---|---|
| Distinguishability depends on what survives. Find two legitimate inputs that look alike afterward but need different actions. | A forced day and a real first-of-month date can become identical. A missing-row error and an unavailable store may both disappear into an empty list. Preserve the difference or obtain independent evidence before acting. | If both need the same response, extra collection can impose risk. An audible count can be useful when the list is separately available. P1–5, F1. |
| Identity has a lifetime. Follow what a reference denotes after its producer changes or disappears. | A callback can outlive an iteration. A retry can outlive a resource. Decide whether the consumer wants the selected value, current state or evidence of a past operation. | A new binding leaves referenced objects shared. Recreating a deleted resource can be correct for a request to ensure present existence. P8, F4, F8–9. |
| Local guarantees compose only under stated conditions. Construct an allowed pair and check the joint result. | Moving each object alone can be legal while both moves form a cycle. Distinct database writes can invalidate each other's decisions. Change the representation or coordinate the actual conflict. | Preventing every change preserves many safety properties. It says nothing about whether useful work finishes in time. F5–7, P18. |
| An event and evidence of it can part company. Compare two histories consistent with the signal. | Both a committed creation and a request that never arrived can leave silence. A test can pass because all inputs qualify or because it examined one. Recover identity before repeating the action or trusting the test. | A confirmed abort is stronger evidence. It still says nothing about an outside recipient. P7–10, P14. |
| Work moves between resources, times and people. Trace the constrained path and the backlog separately. | Batching can save trips while expanding results. A faster replay can preserve deadlines while overwhelming a partner. Identify who gains time and who inherits work. | Aggregate capacity does not establish fairness or a deadline for one old item. P6, P11, P18. |
| Access has a subject, purpose and duration. Compare what is needed with what is possible. | An upload may need a selected object after interruption. A local count need never leave the device. Ask separately what remains after revocation and who can refuse. | An exact accounting of permissions cannot settle whose purpose is legitimate. P12–13, F12. |
| Undo depends on retained state and willing participants. Work backward from a promised reversal. | Version gates help old callers. A prior store remains useful only while compatible and complete. Identify the last point at which the old path can represent new decisions. | More retention can violate a deletion obligation. Reverting software cannot undo a disclosure or deliver an expired event. F9, P12, P17–18. |
| Evidence depends on how it was produced. Trace eligibility, observation and exclusion. | A benchmark can skip awkward lengths. An experiment can exclude those most affected. Compare the observed cases with an independent inventory. | Agreement between two copies of the same error is weak corroboration. A reliable estimate leaves the value of the outcome undecided. P4, P17, F13. |

Two additional questions operate on the whole decision. **Who can challenge the premise and who pays if it is wrong?** The person excluded by a form, the partner absorbing replay and the maintainer supporting an accidental contract may all be missing from the team's measure of success. **What fact would reverse the recommendation?** Hold the requirement fixed when comparing alternatives. If a change becomes cheaper because we quietly accepted a loss, identify the person empowered to accept it.

## Where the map could mislead

Imagine a support engineer is told that a reminder never arrived. This is an invented diagnostic exercise. The person may have an accurate record they cannot perceive, a scheduled action removed after a permission change, a rejected transaction, an expired delivery or a measurement that records acceptance as completion. A retry is defensible in only some of those histories. Check the recipient's ability to recognize the event, the grant at execution, the committed intent, the delivery record and the definition of the counter as each becomes relevant. Stop once the decisive ambiguity is resolved. A complete tour through every discipline would waste time.

Compare two settings missing from much of discovery. For a small offline tool with a restorable copy, one known reader and a tolerated pause, a stopped conversion plus a verified restore may dominate dual writing. For an intermittently connected editor, rejecting useful work until a central check is possible may defeat its purpose. Neither inference licenses giving up an invariant silently. Both require evidence of the user's actual tolerance for delay or loss. These are tests of the map, not observed deployments.

Look beyond dramatic incidents. Favor ordinary changes where an expensive practice can be retired, a smaller mechanism works, or a decision turns on a person absent from the log. Seek a counterexample from a small team, constrained device or uninstrumented workflow before turning a large organization's solution into advice. Frequency, improvement in practitioners' judgment and the balance between common small harms and rare irreversible ones remain open.
