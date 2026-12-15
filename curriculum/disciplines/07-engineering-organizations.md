# 07 · Engineering organizations

Learn to diagnose how staffing, attention, ownership, authority and incentives shape engineering work. Each decision turns on what people can do, what they must wait for and what the organization rewards.

## 07.01 · Task divisibility and coordination costs

**Will two more engineers save a late migration?**

**Decision.** A database migration has nine working days left before a maintenance window. Two volunteers know the reporting tools. Only the migration lead understands the cutover sequence.

**Reasoning.** Trace the chain of tasks that sets the earliest safe finish date. Brooks distinguishes work that must happen in sequence from work people can divide at the cost of training and coordination. Give the volunteers the reports that compare old and new records if the lead would otherwise prepare them before rehearsal. Saving six hours of the lead’s work at a cost of two hours briefing and reviewing frees four hours. If everyone must still wait for a database snapshot, those four hours may save no calendar time. Defer optional historical exports before cutting rollback practice.

**Check.** Forty independent compatibility tests remain on a late port. Experienced volunteers can run them, but one reviewer must clear every result. If completed tests already keep that reviewer busy through the deadline, where would extra help matter? Give qualified help to the reviewer or remove other demands on their time.

**Evidence.** [S1] [S2]

## 07.02 · Attention and interruption costs

**Who should answer support questions while the team investigates a race condition?**

**Decision.** Six engineers watch the support channel. Most questions can wait an hour, but a production outage needs an immediate response.

**Reasoning.** A race condition depends on the order in which events occur. Answering a quick question may mean reconstructing that order on return. Try a rotating responder who checks routine requests within the hour and receives outage alerts immediately. Name a backup for missed alerts and overload. Let the other five mute routine chat and take investigation work off the responder’s schedule. After a week, compare uninterrupted work periods, missed response commitments and unfinished requests with the previous week.

**Check.** Only one engineer knows billing. The responder forwards every billing question to her. What changed? The team added a handoff while leaving her interruptions intact. Batch nonurgent questions for a scheduled pairing session and capture answers the responder can reuse.

**Evidence.** [S3] [S4] [S5]

## 07.03 · Team boundaries and interdependence

**Should two teams keep planning every release together?**

**Decision.** A reporting team needs the data team at every release. Some requests concern unsettled definitions of revenue. Others simply provision another copy of a standard dataset.

**Reasoning.** Review the last five requests. Where did the teams need to learn something together? Collaborate on disputed cases, such as a refund posted the month after a sale, until both teams can apply the same rule independently. For frequent routine copies, let reporting request approved data through a self-service tool. The data team maintains the tool and fixes provisioning failures. Reporting owns how it uses the copy. If requests are rare, a documented manual process may cost less to maintain.

**Check.** What if the tool works but reporting needs help using it? Have the data team coach reporting through the next copy, then step back. If a new audit rule changes which records are allowed, reopen joint review for affected copies.

**Evidence.** [S6]

## 07.04 · Decision rights and delegated authority

**How can a staff engineer unblock three teams without becoming their permanent approver?**

**Decision.** Three teams disagree on a shared event format. The staff engineer coordinates the migration but has no authority to allocate the teams’ time.

**Reasoning.** Ask the teams to confirm who can settle the format dispute and who can commit each team’s time. The staff engineer can organize the decision, collect examples from all three teams and arrange a reversible trial with one sender and one receiver. A successful trial leaves the third team’s assumptions untested. Have the format owner check those cases, publish rules for changes that preserve compatibility and authorize teams to make those changes locally. Send exceptions to the owner. Confirm staffing before announcing dates.

**Check.** Two teams need the same specialist next week. Does approval of the format settle the conflict? The staff engineer can explain what each delay would cost. The person with authority over both commitments must choose or secure more capacity.

**Evidence.** [S7] [S8] [S9]

## 07.05 · Performance measurement and incentive effects

**Why did deployment counts double while changes still take a week to reach production?**

**Decision.** A director wants to renew a deployment quota. One service now ships more often, yet its queue of changes awaiting review keeps growing.

**Reasoning.** Ask what someone close to the quota has reason to do next. Shipping an easy change earns immediate credit. Helping a colleague review a difficult change may earn none. Both choices can be conscientious. Smaller releases can also make failures easier to undo. A growing queue tells us that more changes entered than left, without explaining why. Sample decisions near the deadline. Did easy releases displace reviews, or did smaller batches create more requests? Ask what people postponed. Pause the quota, keep the count visible for learning and explicitly recognize time spent unblocking others. Check whether teams still defer difficult reviews.

**Check.** Support closures rise alongside reopened cases. What would distinguish premature closure from a surge in difficult cases? Compare similar cases around the reward cutoff and ask what prompted closure. Remove the incentive to close unresolved cases before attributing intent to anyone.

**Evidence.** [S10] [S11] [S12] [S13]

## Sources

Scenarios, numbers, checks and proposed interventions are original teaching examples. The notes distinguish book arguments, practitioner guidance and empirical findings.

- S1 · Frederick P. Brooks Jr., [The Mythical Man-Month, chapter 2](https://www.cs.drexel.edu/~yc349/CS451/RequiredReadings/MythicalManMonth.pdf#page=8) — the chapter’s diagrams and late-project example distinguish sequential work, divisible work, training and coordination. The staffing maxim is a simplification.
- S2 · Ryan Singer, [Shape Up, chapter 14](https://basecamp.com/shapeup/3.5-chapter-14) — narrowing scope under a fixed deadline while protecting the quality of essential work.
- S3 · Tom DeMarco and Tim Lister, [Peopleware, third edition](https://www.informit.com/store/peopleware-productive-projects-and-teams-9780133440713) — the publisher’s contents locate flow and interruptions in chapters 10–11. This is a reading reference only.
- S4 · Chris Parnin and Spencer Rugaber, [Resumption Strategies for Interrupted Programming Tasks](https://chrisparnin.me/pdf/parnin-icpc09.pdf) — programmers often navigated code before editing after a break. The activity records could not identify the cause of the break or isolate time lost to chat.
- S5 · Dave O’Connor, [Site Reliability Engineering, chapter 29](https://sre.google/sre-book/dealing-with-interrupts/) — Google’s practices for urgent alerts, routine tickets, backup coverage and realistic workloads.
- S6 · Team Topologies, [Team Interaction Modeling](https://teamtopologies.com/key-concepts-content/team-interaction-modeling-with-team-topologies) — the companion article to Matthew Skelton and Manuel Pais’s book distinguishes temporary collaboration, consuming a service and temporary coaching, called facilitation.
- S7 · Tanya Reilly, [The Staff Engineer’s Path, part two resources](https://www.noidea.dog/staff/) and [Mapping the immovable objects in engineering projects](https://leaddev.com/velocity/mapping-immovable-objects-engineering-projects) — the author discusses distinguishing advice from directives and negotiating competing priorities.
- S8 · Atlassian, [DACI decision-making framework](https://www.atlassian.com/team-playbook/plays/daci) — separates the person organizing a decision from the person authorized to make it.
- S9 · Ben Collins-Sussman, [Software Engineering at Google, chapter 6](https://abseil.io/resources/swe-book/html/ch06.html) — delegation, revisiting decisions and reducing dependence on a single leader.
- S10 · Nicole Forsgren, Jez Humble and Gene Kim, [Accelerate, publisher adaptation](https://itrevolution.com/articles/measure-software-delivery-performance-four-key-metrics) — deployment frequency as an indirect indicator of batch size and the risks of rewarding conflicting local goals.
- S11 · Donella H. Meadows, [Thinking in Systems, “Bathtubs 101”](https://donellameadows.org/wp-content/userfiles/bathtubs101.pdf) and [Leverage Points](https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/) — the draft book excerpt explains accumulation. The essay distinguishes information from the rules and incentives attached to it.
- S12 · DORA, [Software delivery performance metrics](https://dora.dev/guides/dora-metrics/) — warns about turning deployment frequency into a target and explains why smaller changes can aid recovery.
- S13 · Fuhai Hong, Tanjim Hossain, John A. List and Migiwa Tanaka, [Testing the Theory of Multitasking](https://www.nber.org/system/files/working_papers/w19660/w19660.pdf#page=2) — a factory experiment found that a quantity bonus increased defects among flat-wage workers. The defect increase was statistically inconclusive for workers already paid by the piece. This illustrates a possible tradeoff in another setting.
