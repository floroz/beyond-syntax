# Three possible curricula for Beyond Syntax

**[Current proposal · Six disciplines in learning order](topics/README.md)** shows the topic progression, the decisions that connect the disciplines and the research gaps.

**[Revised proposal · How software behaves in production](systems.md)** brings together named disciplines, practical entry points and recurring principles. It gives the most space to operating and understanding production systems. The three earlier alternatives below document how we arrived there.

Imagine an engineer opening Beyond Syntax twice. On Monday they have fifteen minutes and a colleague has just proposed sharding the database. On Saturday they have no urgent question. They enjoyed learning something on Monday and would like to come back for a month. What should they find?

**I’d start with A.** A familiar subject gives Monday’s visitor a way in. A single calendar that keeps acquiring new constraints gives Saturday’s reader a reason to return. The strongest challenge comes from C. Someone who can explain the calendar perfectly may still miss the same problem in a few lines of unrelated code.

## What organizes the collection?

| Proposal | Where the reader starts | What gives the journey continuity | What becomes harder |
|---|---|---|---|
| [A · Foundations for working engineers](foundations.md) | “I want to understand databases.” | Each new constraint changes a decision about the same booking calendar. | A familiar example can give away which reasoning to use. |
| [B · What’s on your desk?](practice.md) | “I have to decide whether to approve this change.” | A team follows a repair request from the first proposal to the decision to retire an old service. | An engineer studying concurrency must collect the ideas from several kinds of work. |
| [C · The second time you see the problem](transfer.md) | “Which differences can I safely ignore?” | The question stays familiar while the setting changes from code to a system to a decision involving other people. | An unfamiliar question is a poor search term for someone who knows the name of the technology. |

These are different ways to arrange a collection. In each, a month follows a selected route. Finishing every subject in a month would be a different promise.

## The three maps at a glance

**[A · Ten disciplines](foundations.md#what-belongs-together)**

| Discipline | Representative topics | Discipline | Representative topics |
|---|---|---|---|
| Domain modeling | Identity, state, invariants | Interaction and accessibility | Selection, feedback, undo |
| Algorithms and data structures | Ordering, graph traversal, cost | Programming languages and memory | References, ownership, cancellation |
| Software design | Interfaces, compatibility, dependencies | Testing and measurement | Counterexamples, sampling, experiments |
| Security and privacy | Delegation, revocation, disclosure | Databases and concurrency | Keys, joins, transactions, snapshots |
| Performance and capacity | Bottlenecks, queues, deadlines | Distributed systems and recovery | Replication, retries, sharding, failover |

**[B · Seven kinds of work](practice.md#a-map-of-the-work)**

| When an engineer is… | Representative topics |
|---|---|
| Scoping a request | Business rules, assisted access, privacy |
| Changing existing code | Compatibility, ownership, error handling |
| Reviewing a shortcut | Early stopping, ties, concurrent changes |
| Investigating a report | Stale reads, lost replies, misleading tests |
| Deciding whether to expand a rollout | Missing observations, fallback behavior |
| Keeping a service available | Queues, deadlines, capacity, sharding |
| Retiring a path | Dormant consumers, access withdrawal, unfinished work |

**[C · Five recurring questions](transfer.md#the-map)**

| What the reader learns to ask | Where the question returns |
|---|---|
| Which differences matter? | Parsing a value, revisiting a graph node, minimizing disclosure, changing a schema |
| Whose choice takes effect? | Form input, competing bookings, delegated access, revocation |
| What remains the caller’s responsibility? | Shared APIs, cancellation, payment retries, rebuilding history |
| Where did the work go? | Sorting, queues, sharding, retained memory |
| What could escape observation? | Assertions, debugging, load tests, product experiments |

## How a month might feel

| | A · The calendar | B · The repair service | C · Two questions across four settings |
|---|---|---|---|
| Week 1 | Agree what counts as a booking. Can one meeting start when another ends? | Decide when a photo helps a technician choose the right part. Who cannot supply one? | Tell a valid JSON `null` from a parsing failure. Check whether a test would notice a missing row. |
| Week 2 | Find the next meeting. Now let someone cancel it. What must the program remember? | Review a change that saves labels for later. Will the first label survive reading the second? | Visit the same graph node by a shorter path. Reconstruct how a cache can serve an old value after an update. |
| Week 3 | Two rooms are free but only one instructor remains. What must committing a booking protect? | Fewer completed jobs need repeat visits. Did the hardest requests simply stop reaching completion? | Decide which part of a photo a recipient needs. Discover how a load test can hide demand. |
| Week 4 | One meeting joins to three attendees. Fix the report’s meaning before trying to make it faster. | Decide whether to retire the inbox while customers still reply to old threads. | Ask what an old release can infer about a partial refund. Check whether fewer cancellations really mean fewer mistakes. |

## One visitor, three ways to understand sharding

The [same research](../../research/knowledge/sharding.md) supports three useful first experiences.

- **A starts with the mechanism.** A replica adds a copy. Sharding divides write ownership. If one customer alone exceeds a writer’s capacity, keeping each customer together defeats the plan. Follow into transactions to see what the split would cost.
- **B starts with the symptom.** Technicians wait for records during a monthly report. Would moving that report off peak remove the problem? The engineer might go back to work with a reason to decline the proposed project.
- **C starts with a counterexample.** Three customers need 60 units each. Two writers provide 100 each. The total fits, but keeping each customer whole forces 120 onto one writer. Now ask when an apparently adequate staffing schedule fails for the same reason.

## What I would keep and what I would question

Keep **A’s subject names** for now. Borrow **B’s concrete reasons to enter each subject** and **C’s habit of returning in an unfamiliar setting**. For example, after the calendar report, switch to a support dashboard. A case has three replies. Does a count of rows tell us how many cases are open? Then ask when counting the replies *is* the correct choice. This exchange replaces another calendar example and tests whether the reader can identify the unit independently.

The biggest open decision is how much space ordinary programming and data modeling deserve. The [investigations](../../research/investigations/README.md) give us strong material for diagnosing a stale read, challenging a test and reasoning about retries. They give us fewer comparisons of everyday schema designs, collection choices or refactoring decisions. I would prioritize those before adding a second large migration to the main journey. The titles “Security and privacy” and “Programming languages and memory” also promise more breadth than the current evidence supplies.

Three editors developed the alternatives independently from the reviewed collection. The first work-based proposal resembled the subject map closely, so its author recast it around occasions of work. A separate critic challenged the evidence and proposals A and C. The comparison incorporates those objections. The journeys are invented and their pace and transfer remain untested. This is a choice of direction. Discipline boundaries, coverage and lesson counts remain open.
