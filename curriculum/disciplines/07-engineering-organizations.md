# 07 · Engineering organizations

Follow a piece of work through a team. Who can advance it, whose attention does it need, who can commit to a change and what does each person get credit for?

## 07.01 · Task divisibility and coordination costs

**Will two volunteers save a late migration?**

**Decision.** Rehearsal needs a plan, scripts and a snapshot by hour eight. The snapshot arrives at six. The lead needs four hours for the plan and six for comparison scripts. Both can start before the snapshot. Delegating the scripts adds an hour of briefing and an hour of review by the lead.

**Reasoning.** Alone, the lead finishes at ten. After briefing, the lead writes the plan while one volunteer spends six hours scripting. Review ends at eight, costing 13 person-hours altogether. Two volunteers together need five hours for scripts. Review ends at seven, costing 18 person-hours. Choose two if one hour of margin reduces the risk of missing the window enough to justify five extra person-hours. If briefing takes three hours, even two volunteers finish too late.

**Check.** Forty tests remain on a port. Completed tests already keep the sole reviewer busy past the deadline. More testers? Free the reviewer from other duties or find another qualified reviewer.

**Evidence.** [S1] [S2] [S14] · [Notes](../../research/sources/07/README.md#0701--who-can-move-the-deadline)

## 07.02 · Attention and interruption costs

**Who should answer support questions while six engineers investigate a race condition?**

**Decision.** Everyone watches chat so whoever knows the answer can reply. Routine questions need answers within an hour. Outages need immediate attention.

**Reasoning.** One person answers, yet several may lose track of which write happened first. Try a rotating responder free of project work. Reserve a backup for missed alerts and overflow. Let everyone else mute routine chat. Four simultaneous questions each taking 20 minutes to answer exceed one responder’s hour. Bring in the backup immediately. Compare missed deadlines, unfinished requests and uninterrupted investigation time on days with similar demand. Ask whether investigators still check chat and whether those checks disrupt their work.

**Check.** Every billing question still reaches the same specialist. Has the rotation helped her? Count her interruptions. Pair her with the responder on recurring questions and check which ones the next responder can answer alone.

**Evidence.** [S4] [S5] [S15] · [Notes](../../research/sources/07/README.md#0702--where-do-interruptions-land)

## 07.03 · Team boundaries and interdependence

**Should reporting and data engineers plan every release together?**

**Decision.** Four of the last five requests were for copies of an approved dataset. The fifth concerned a January sale of $100 fully refunded in February. Both teams’ tests pass.

**Reasoning.** After the refund, ask each team to report both months. Reporting restates January sales, giving zero in both months. Data counts monthly net activity, giving $100 then −$100. The combined total hides the disagreement. Can January’s published figure change? Agree with the report owner and keep the monthly results as a shared test. Release independently while the contract holds. Revisit changes in meaning together. Automate routine copies only if repeated handoffs justify maintaining the tool.

**Check.** A team repeatedly asks for help with a working tool. Watch one request. Coach them if they lack practice. If a new audit rule changes which rows they may copy, reopen that decision together.

**Evidence.** [S6] [S16] [S17] · [Notes](../../research/sources/07/README.md#0703--when-can-teams-work-independently)

## 07.04 · Decision rights and delegated authority

**Can a staff engineer unblock three teams without approving every release?**

**Decision.** A director suggests adding an optional field to an order event by Friday. The sender and dashboard pass a trial. The staff engineer coordinating the change can call a meeting but cannot promise anyone’s time.

**Reasoning.** Ask what depends on Friday. The format owner decides compatibility. Billing’s manager commits staff time. Replay the event through billing, the third team. Its parser rejects unknown fields. Arrange the parser change first. The format owner can delegate routine additions once every supported consumer passes compatibility checks, reserving exceptions for review.

**Check.** An older billing parser missed the trial and orders stop arriving. Wait for the format owner? If authorized, the sender’s on-call engineer should pause rollout now. Have the incident commander coordinate recovery across services and assign someone to reconcile missed orders. Return routine decisions to teams afterward.

**Evidence.** [S7] [S8] [S9] [S18] [S19] · [Notes](../../research/sources/07/README.md#0704--who-may-decide-when-the-situation-changes)

## 07.05 · Performance measurement and incentive effects

**Deployments doubled after a quota began. Should the director renew it?**

**Decision.** Each engineer gets credit toward a Friday deployment target for shipping, none for reviewing. Changes still take a week to reach production. Typically 20 requests enter review each week and 20 leave. This week the queue grew by eight.

**Reasoning.** Smaller releases could generate 28 requests while reviewers clear 20. Or 20 arrive and reviewers clear 12. Did shipping displace reviews? Compare arrivals, staffing and the age of similarly difficult reviews across several Fridays. Include work still waiting. Ask what people postponed. Pause the reward, keep the count visible and check again. A reversal would strengthen the explanation without proving it.

**Check.** More support tickets close and more reopen. Did quality fall? Compare the fraction reopened within seven days for similar tickets with a full week of follow-up. Larger volume alone could raise both counts.

**Evidence.** [S10] [S11] [S12] [S13] [S20] · [Notes](../../research/sources/07/README.md#0705--what-did-the-target-change)

## Sources

The cases, quantities, decisions and checks are original teaching examples. The [research notebook](../../research/sources/07/README.md) records evidence, limits and further reading, including the contents-only reference S3.

- S1 · Frederick P. Brooks Jr., [The Mythical Man-Month](https://www.cs.drexel.edu/~yc349/CS451/RequiredReadings/MythicalManMonth.pdf#page=8), ch. 2, figs. 2.1–2.4 and the late-project example.
- S2 · Ryan Singer, [Shape Up](https://basecamp.com/shapeup/3.5-chapter-14), ch. 14, “Cutting scope isn’t lowering quality.”
- S4 · Chris Parnin and Spencer Rugaber, [Resumption Strategies for Interrupted Programming Tasks](https://chrisparnin.me/pdf/parnin-icpc09.pdf), pp. 83–85, tables 4–5.
- S5 · Dave O’Connor, [Dealing with Interrupts](https://sre.google/sre-book/dealing-with-interrupts/), ch. 29, “On-call” and “Tickets.”
- S6 · Team Topologies, [Team Interaction Modeling](https://teamtopologies.com/key-concepts-content/team-interaction-modeling-with-team-topologies), “Collaboration,” “X-as-a-Service” and “Facilitating.”
- S7 · Tanya Reilly, [Mapping the immovable objects in engineering projects](https://leaddev.com/velocity/mapping-immovable-objects-engineering-projects), “There be dragons.”
- S8 · Atlassian, [DACI](https://www.atlassian.com/team-playbook/plays/daci), Driver and Approver roles.
- S9 · Ben Collins-Sussman, [Leading at Scale](https://abseil.io/resources/swe-book/html/ch06.html), ch. 6, “Delegating subproblems to leaders.”
- S10 · Nicole Forsgren, Jez Humble and Gene Kim, [Accelerate](https://itrevolution.com/wp-content/uploads/2022/06/ACC_excerpt.pdf#page=47), ch. 2, p. 15 and note 2.
- S11 · Donella H. Meadows, [Bathtubs 101](https://donellameadows.org/wp-content/userfiles/bathtubs101.pdf), p. 1, and [Leverage Points](https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/), points 6 and 5.
- S12 · Nathen Harvey, [DORA’s software delivery performance metrics](https://dora.dev/guides/dora-metrics/), “Common pitfalls” and “Next steps.”
- S13 · Fuhai Hong, Tanjim Hossain, John A. List and Migiwa Tanaka, [Testing the Theory of Multitasking](https://www.nber.org/system/files/working_papers/w19660/w19660.pdf#page=2), tables 4–6.
- S14 · Laurie Williams, Anuja Shukla and Annie I. Antón, [Pair Programming and the Factors Affecting Brooks’ Law](https://repository.lib.ncsu.edu/server/api/core/bitstreams/c27eacac-5818-4415-b3a1-4d27872c117b/content), §§6.1–6.2.
- S15 · Sandra Ohly and Luca Bastin, [Effects of task interruptions caused by notifications from communication applications on strain and performance](https://pmc.ncbi.nlm.nih.gov/articles/PMC10244611/), §§2–4.
- S16 · James D. Herbsleb and Rebecca E. Grinter, [Splitting the Organization and Integrating the Code](https://herbsleb.org/web-pubs/pdfs/herbsleb-splitting-1999.pdf), §4.1.2.
- S17 · James D. Herbsleb and Audris Mockus, [An Empirical Study of Speed and Communication in Globally-Distributed Software Development](https://herbsleb.org/web-pubs/pdfs/Herbsleb-Empirical-2003.pdf), §4.1.
- S18 · Katherine J. Klein, Jonathan C. Ziegert, Andrew P. Knight and Yan Xiao, [Dynamic Delegation](https://faculty.wharton.upenn.edu/wp-content/uploads/2012/05/Klein_Ziegert_Knight_Xiao_Dynamic_Delegation_ASQ.pdf), manuscript pp. 25–28.
- S19 · Jennifer Mace, Jelena Oertel, Stephen Thorne and Arup Chakrabarti with Jian Ma and Jessie Yang, [Incident Response](https://sre.google/workbook/incident-response/), roles and case 3 review.
- S20 · Lukas Moldon, Markus Strohmaier and Johannes Wachs, [How Gamification Affects Software Developers](https://publications.rwth-aachen.de/record/811490/files/911490.pdf), RQ2, fig. 6.
