# A month with the reservation desk

Start with a customer deciding whether to buy a train ticket. End with a front desk that has to open during an incident. This route selects **one exercise per weekday for four weeks**. Use the pace that works for you. Follow the numbered day links to stay on this route. The [full collection](README.md) includes additional decisions.

You should be able to follow a function call, read a small table and recognize a request and a reply. On days 8 and 9 you can work from the rows and the plans without running SQL. Keep one page of notes for your version of the service. At the end of each day, answer the prompt in the right column and name one fact that would change your choice. Examples reset their clocks and workloads between exercises.

## Week 1 · What did the caller get?

For now, ignore restarts. A receipt means someone owes the caller a decision. A confirmation grants the room for the agreed interval. A temporary hold expires with the process that owns it.

| Day | Decision | Add to your design |
|---|---|---|
| 1 | [What does a successful response promise?](architecture/api-contracts.md) | The exact words a customer may rely on, and when they become true. |
| 2 | [Who enforces a change to the booking rule?](architecture/module-boundaries.md) | One rule shared by both callers and one choice that belongs to the desk alone. |
| 3 | [Can the next request run?](concurrency/execution-models.md) | Draw where a second request can run and which copy of the holds it sees. |
| 4 | [Which steps have to happen together?](concurrency/atomic-check-and-claim.md) | An order of events that defeats the first design, then a point where one caller must lose. |
| 5 | [What survives a timeout?](concurrency/cancellation-and-cleanup.md) | For an import, name who can still write, who returns the buffer and how to resume. |

**Friday check.** Your desk now has two processes, each with a perfect lock and its own list. Draw two successful holds for the same room and hour. Could either clerk use the wording you wrote on day 1? [Check your reasoning](#two-clerks).

## Week 2 · Keep one database honest

The desk and an importer now write to one authoritative store. A booking occupies its start and releases its end. A transaction can apply a group of changes together. You still need to decide what competing transactions may observe.

| Day | Decision | Add to your design |
|---|---|---|
| 6 | [Which reservations conflict?](data/records-and-room-conflicts.md) | An overlapping pair you must reject and an adjacent pair you must allow. |
| 7 | [Can two rooms share the last instructor?](data/transactions-and-isolation.md) | The additional claim both approvals must protect and how a losing caller learns the result. |
| 8 | [Why are there three hours in two?](data/joins-and-counts.md) | A tiny ledger with the right totals before you write the query. |
| 9 | [Should the report use the index?](data/indexes-and-query-plans.md) | A plan for a narrow lookup and a broad report, plus the edit that incurs the maintenance cost. |
| 10 | [How many answers arrived on time?](performance/tail-latency-and-throughput.md) | A measurement that includes the work a waiting client might never send. |

**Friday check.** Your report now takes half the time. The totals for booked minutes and registrations agree with your ledger. All 200 customers get decisions on time. Find one way the new report could still be wrong. [Check your reasoning](#a-faster-report).

## Week 3 · Work leaves the process

Keep one writer. Add a read-only copy that applies its changes later, then an independent payment provider. A customer needs to see a confirmed booking again. A manager can sometimes wait for a report. A provider can finish a charge even after your caller leaves.

| Day | Decision | Add to your design |
|---|---|---|
| 11 | [Would another worker help?](performance/worker-and-connection-pools.md) | Follow the worker and connection until each becomes available again. |
| 12 | [Why did a confirmation disappear?](data/snapshots-and-cache-fills.md) | Two ways to see an old answer even when the primary holds the new one. |
| 13 | [Which reads can use the copy?](distributed/replication-and-read-consistency.md) | A test for including the customer's change, and a fallback if the copy misses the deadline. |
| 14 | [What happened to the deposit?](distributed/partial-failure-and-timeouts.md) | Every provider outcome consistent with silence, and the next person responsible for finding out. |
| 15 | [Can we safely try again?](distributed/retries-and-idempotency.md) | State which identity must survive a restart and what a withdrawal changes. |

**Friday check.** A teammate suggests giving every import and every payment an identifier, then restarting any timed-out operation with its old identifier. Which failure on day 5 survives that change? What could still go wrong with a provider that remembers every key? [Check your reasoning](#two-timeouts).

## Week 4 · Operate the service people already depend on

A release lets the desk return part of a deposit. Some payments stall. Your job includes keeping independent work available and settling promises that outlive the release.

| Day | Decision | Add to your design |
|---|---|---|
| 16 | [What counts as a good answer?](reliability/service-levels.md) | An eligible population, a deadline, and a safety rule no average can excuse. |
| 17 | [Which feature can fail on its own?](reliability/failure-isolation.md) | A limit that protects room lookups, and a way to test recovery without spending every worker. |
| 18 | [Can we go back to yesterday's code?](reliability/rollback.md) | The first committed change that makes a simple rollback unsafe. |
| 19 | [Which copy can you safely restore?](reliability/disaster-recovery.md) | Choose which changes to preserve. Time the repair through the first correct result at the desk. |
| 20 | [The desk opens in eight minutes](reopening.md) | Give the desk a decision now, the evidence that would change it and a named owner for every unresolved case. |

Return to the words you wrote on day one. Would a customer who reads them know whether to buy the train ticket? If the answer changed, point to the exact operation that now makes the promise safe.

## Compare your Friday answers

### Two clerks

Both clerks can grant a hold. Each process excludes only its own rivals. Neither hold justifies telling the customer to buy a ticket. What will every writer have to consult before making a confirmation? [Continue to week 2](#week-2--keep-one-database-honest).

### A faster report

Drop empty room C and every total still matches. Compare the room identities and the number of rows for each one too. Keep the original arrivals and report deadline fixed when you repeat the test. [Continue to week 3](#week-3--work-leaves-the-process).

### Two timeouts

The reader can still overwrite a new renter's buffer. Establish its last access and account for the bytes it consumed. A repeat payment could still collect the first charge after withdrawal. Check permission for the new attempt as well as what happened to the old one. [Continue to week 4](#week-4--operate-the-service-people-already-depend-on).

[Explore all six disciplines](README.md)
