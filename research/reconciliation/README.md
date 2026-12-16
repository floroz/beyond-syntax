# Research remit for inquiry selection

Phase 2 handoff · 15 December 2026

What decision could a practicing engineer defend better after understanding the mechanism behind it? Favor decisions where an ordinary check can pass and the person relying on it can still be let down. Give equal consideration to removing a precaution, doing less, postponing a commitment or declining a proposed change. Harm can appear as months of awkward maintenance or someone quietly abandoning a task.

## For the next lead

Use the [research charter](../README.md) and [lead handoff](../methodology/README.md). Give each specialist a fresh, self-contained brief with the purpose, evidence requirements and the responsibility they will investigate. Keep other specialists' proposals and the coordinator's comparison out of their context. Preserve independent reasoning, excluded possibilities, uncertainty and challenges to the remit before reconciling proposals.

The boundaries below express decisions worth protecting. Specialists can start from a concept, a surprising result or a recurring choice. Let them identify the most useful inquiries, including cases that undermine these boundaries. A discipline can support several distinct lines of inquiry, share a decision with another or turn out to need no independent investigation. The order has no significance.

## Provisional disciplines

### Problem definition and domain modeling

Who is owed what outcome, who can establish the facts, and what could we change about the request itself? Investigate how engineers uncover competing meanings, neglected populations and constraints mistaken for policy. Seek a decision where preserving the essential obligation allows a much smaller intervention, or where a convenient simplification quietly changes who qualifies. Without this responsibility, an engineer can deliver a technically successful solution to the wrong problem.

### Human interaction and accessibility

Can people with different capabilities, tools and circumstances initiate, perceive, understand, recover from and correct an action? Examine what someone can actually know or supply and how they tell what changed. Include the effects of refusing, abandoning or repeating a task. An accurate internal record cannot establish that the person could act on it. Reconsider the boundary with modeling if the same evidence reliably resolves both meaning and practical access.

### Algorithms and data representation

Which distinctions must survive a transformation and how much work does it force as the input changes? Investigate how to choose between plausible representations, show why an intermediate step is safe, or construct the input that defeats an apparently sound shortcut. Seek where a growth argument, an error bound or the right to discard partial work changes an everyday choice. Without this responsibility, familiar workloads and a valid data structure can hide an incorrect result or untenable cost.

### Program execution and resource lifetime

Which value or resource does a piece of work actually use, and who can change, retain, release or cancel it? Investigate what happens when consumers outlive their producers, when work stops early and when implementation costs become hard constraints. Preserve failures possible with a single actor. A correct abstract procedure can still read changed state or leave resources in use. Seek evidence from more than one execution model before generalizing.

### Software design and dependencies

Which choices should stay local, which must be shared, and what may callers rely on? Examine how engineers decide to split, combine, replace or remove code and dependencies. Seek a concrete later change that tests the original claim of independence. Include effects on comprehension, compatibility, maintenance and the person diagnosing failure. A clean interface can preserve a hidden lifetime or force unrelated changes together. Distinguish reasons to separate responsibilities from reasons to operate them in separate places.

### Concurrency and coordination

Which combinations of legitimate actions can violate a rule, and which actions must eventually succeed? Investigate what others may observe before, during and after disagreement. Compare ways to avoid conflict, enforce a joint decision or reconcile later. Include the case in which a participant pauses, loses authority or becomes unavailable. Without this responsibility, individually correct operations can compose into an impossible history, or safety can be achieved by refusing useful work indefinitely.

### Communication and uncertain outcomes

What can each party know and safely do when the other may already have acted? Investigate intent, freshness, ordering, delivery and the point where responsibility passes between participants. Ask who can tell whether repeating, abandoning or compensating for work is appropriate and what happens after evidence expires. An impeccable local decision can still result in a lost or repeated external effect. Revisit the boundary with coordination when the right to decide and the ability to learn the result repeatedly require the same mechanism.

### Performance, capacity and placement

What resource sets the limit, how does demand accumulate, and where should work and state live? Consider the decision to change placement in the first place. Compare simpler remedies under the same obligations. Investigate skew, locality, bottlenecks shared across nominally separate components and the costs of ongoing operation. Include who waits or loses service when work is admitted, delayed or dropped. A favorable average can hide an indivisible bottleneck or a cost transferred to a partner. Reopen placement as a distinct discipline if decisions about isolation and locality repeatedly disappear inside performance tuning.

### Authority and information flow

Who may act on what, for which purpose, under whose control and for how long? Investigate the difference between granting a capability, enforcing a decision and controlling what happens to data afterward. Include denial, delegated action, changed circumstances, deliberate misuse and the interests of people who cannot refuse. A technically valid operation can still exceed legitimate authority. Seek where tighter restrictions obstruct necessary work and where a narrower data flow removes the need to trust another party.

### Verification, diagnosis and empirical judgment

What plausible failure or rival explanation would produce the same observation? Investigate how to choose a revealing test, establish what it exercised, determine whose experience was measured and decide when additional evidence is worth its cost. Include diagnosis under sparse information. Treat causal claims, intended behavior and observed behavior separately. A precise measure can suppress the very cases that matter, and recreating an old result can preserve a defect.

### Delivery and recovery

When should a team proceed, pause, intervene or restore service? Investigate the claims needed at each intermediate state, including what actually ran, which history remains recoverable and what others may already have done. Compare the costs of preparation and repair with the cost of a simpler interruption. A change can be easy to revert while its effects are impossible to undo. Distinguish a known starting point from one that must be reconstructed during a failure. Split the inquiry if time pressure changes how acceptable loss and decision authority must be established.

### Engineering collaboration and responsibility

Who has the knowledge, attention, independence and authority to improve a decision or correct it later? Investigate how choices about division of work, review, handoffs, incentives or delegation change outcomes with the technical proposal held fixed. Seek alternatives that explain an apparent process effect through a different mix of work or demand. Without this responsibility, advice can assume a capable decision maker who does not exist. Independent standing remains contested. Keep it when participation or decision rights change what can be done or known. Integrate it elsewhere if it only changes the price of an already understood choice.

## How to challenge the remit

Carry a principle to an unfamiliar setting and try to break it. A distinction lost in one representation may be recoverable from another. A reference can outlive what it identifies. A local guarantee may require participation by every writer. The work removed from one path may surface later in someone else's queue. A reversible change may leave an irreversible effect. The act of measuring or rewarding an outcome can change who appears in the evidence. Ask which assumption makes each inference useful, where the analogy ends and what fact would reverse the decision.

Prefer a finding that changes the plausible alternatives, reveals a neglected consequence or makes a difficult judgment checkable. Keep important questions open when the evidence is thin. Public accounts can favor large organizations, well-instrumented systems and visible incidents. Look for ordinary maintenance, constrained environments, difficult-to-observe harms and cases where the simpler choice held up. A lack of a convenient demonstration says little about a decision's importance.
