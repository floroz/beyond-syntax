# From one reservation to a service in production

A customer asks for the last room. Your service replies in 80 milliseconds. The customer buys a train ticket. What, exactly, have you promised?

Follow that promise from a single function to a live incident. Before each worked answer, pick a design and write down one result you expect to see. Then change one fact. **What would make you switch?**

## Pick a way in

- **[Follow the service for four weeks](month.md).** Take twenty selected decisions from the first customer reply to the incident at the desk.
- **[Browse every lesson](#the-full-sequence).** Start with a question you have today or read each discipline in order. The cases restate the assumptions needed to enter there.
- **Trace one symptom.** Stop once you have a defensible decision. If it depends on an assumption you can't verify, take the next question with you.

| The immediate problem | The first check | Where the same symptom can lead |
|---|---|---|
| Two customers got the last room | [Can one handler suspend between checking and claiming?](concurrency/atomic-check-and-claim.md) | [Which rule reaches the importer too?](data/records-and-room-conflicts.md) |
| The database is “too slow” | [Read the plan for the actual query](data/indexes-and-query-plans.md) | [Find the resource still occupied](performance/worker-and-connection-pools.md) and [test a larger writer against more application instances](performance/vertical-and-horizontal-scaling.md). |
| We might have to shard | [Which claims would the key separate?](data/partition-keys-and-sharding.md) | [How long can one writer last?](performance/capacity-planning.md) If the split still earns its cost, [stall one owner](distributed/cross-shard-transactions.md) and [interrupt the move](reliability/live-migration.md). |
| My saved change vanished | [Separate a late cache fill from an old snapshot](data/snapshots-and-cache-fills.md) | [Check the answering replica](distributed/replication-and-read-consistency.md) and [reconstruct the failed read](reliability/diagnosis.md). |
| The payment timed out | [Could a remote charge still settle?](distributed/partial-failure-and-timeouts.md) | [Decide whether you can retry](distributed/retries-and-idempotency.md) and [match the dispatches to settlements](reliability/reconciliation.md). Compare [a timed-out file read](concurrency/cancellation-and-cleanup.md) where different evidence lets you resume. |
| A bad release is live | [Check which traffic actually saw it](reliability/staged-deployment.md) | [Test the fallback on state that now exists](reliability/rollback.md) before [reopening the desk](reopening.md). |

## The service you'll meet

A desk clerk and a self-service client accept requests. A receipt means someone owes the customer a decision. A confirmation reserves a room for an interval, including its start and excluding its end. Two active confirmations for the same room must never overlap. A service target for answering promptly allows some late answers. It gives nobody permission to sell a room twice.

Each case changes a few conditions. Some rooms need an instructor. Some bookings need deposits. An importer may write directly to the same store. Figures belong to the case that states them. Carry the promises and the questions forward, and check the new assumptions before reusing a calculation.

## The full sequence

### 1 · [Software Architecture and Design](architecture/README.md)

A preview of an empty calendar becomes a promise when someone commits the room. Keep that decision intact as the callers, dependencies and release boundaries change.

1. [API contracts](architecture/api-contracts.md) · Can the customer buy the train ticket?
2. [Module boundaries and coupling](architecture/module-boundaries.md) · Who needs to know about the cleaners?
3. [Shared libraries and compatibility](architecture/library-compatibility.md) · An upgrade changes which error handler runs.
4. [Asynchronous handoffs](architecture/asynchronous-handoffs.md) · When can the desk reply before sending mail?
5. [Processes and services](architecture/service-boundaries.md) · Would a separate release contain the crash?

### 2 · [Concurrency and Execution](concurrency/README.md)

Two callers reach the same operation. Find what can overlap, which state they share and how long each may keep using it.

1. [Event loops, threads and processes](concurrency/execution-models.md) · Can a second handler answer while the first waits?
2. [Atomicity and locks](concurrency/atomic-check-and-claim.md) · One stored hold, two successful replies.
3. [Contention and deadlock](concurrency/contention-and-deadlock.md) · Will either transfer finish?
4. [Borrowing and memory retention](concurrency/borrowed-memory.md) · Two badges print the same room.
5. [Cancellation and cleanup](concurrency/cancellation-and-cleanup.md) · Can the next import have this buffer?

### 3 · [Data Systems](data/README.md)

An importer can bypass the first process's lock. Move the decision to a store every writer reaches. Then check what its readers can infer.

1. [Keys and constraints](data/records-and-room-conflicts.md) · Which two claims must collide?
2. [Transactions and isolation](data/transactions-and-isolation.md) · One instructor, two classrooms.
3. [Joins and counts](data/joins-and-counts.md) · Did we really sell three hours in two?
4. [Indexes and query plans](data/indexes-and-query-plans.md) · Why did the big report get slower?
5. [Snapshots and cache invalidation](data/snapshots-and-cache-fills.md) · Where did the confirmation go?
6. [Partition keys and skew](data/partition-keys-and-sharding.md) · Will a second writer help?

### 4 · [Performance and Scalability](performance/README.md)

The report is correct and confirmations are late. Measure demand from when it comes due, then test each proposed fix against both deadlines.

1. [Tail latency and throughput](performance/tail-latency-and-throughput.md) · Where did sixteen customers go?
2. [Worker and connection pools](performance/worker-and-connection-pools.md) · Why is a quiet machine keeping people waiting?
3. [Backpressure and admission](performance/backpressure-and-admission.md) · Who gets the next two places?
4. [Scaling up and out](performance/vertical-and-horizontal-scaling.md) · Which purchase raises the limit?
5. [Load balancing](performance/load-balancing.md) · Can a better route rescue the report?
6. [Capacity planning](performance/capacity-planning.md) · When must the team start preparing?

### 5 · [Distributed Systems](distributed/README.md)

A provider can finish after you stop waiting. A replica can answer without the latest change. Decide which evidence is enough to act while another participant is out of sight.

1. [Partial failure and timeouts](distributed/partial-failure-and-timeouts.md) · Did the provider take the deposit?
2. [Retries and idempotency](distributed/retries-and-idempotency.md) · What if the customer withdraws?
3. [Webhook acknowledgments](distributed/webhook-acknowledgments.md) · When can the sender discard its copy?
4. [Broker delivery guarantees](distributed/broker-delivery.md) · What survives a consumer crash?
5. [Replication and read consistency](distributed/replication-and-read-consistency.md) · When can a copy answer?
6. [Consensus and leader election](distributed/consensus-and-leader-election.md) · Which booking survives the vote?
7. [Fencing stale writers](distributed/fencing-stale-writers.md) · What if the former leader writes first?
8. [Cross-shard transactions](distributed/cross-shard-transactions.md) · Which bookings still need one decision?

### 6 · [Reliability and Production Engineering](reliability/README.md)

A release changes the refund rules while bookings are still arriving. Decide whether to intervene, what can stay open and how to prove a repair worked.

1. [Service levels and monitoring](reliability/service-levels.md) · Does a timely receipt count?
2. [Alerting and incident response](reliability/paging.md) · Would waking someone help?
3. [Observability and diagnosis](reliability/diagnosis.md) · Why did a cancellation vanish?
4. [Isolation, circuit breakers and degradation](reliability/failure-isolation.md) · Can the desk outlast a payment stall?
5. [Staged deployment](reliability/staged-deployment.md) · Did the canary run a refund?
6. [Live migration](reliability/live-migration.md) · Can the copy catch up?
7. [Cutover](reliability/cutover.md) · How late can we turn back?
8. [Rollback](reliability/rollback.md) · How much would yesterday's release refund?
9. [Redundancy and failover](reliability/failover.md) · Which standby can take bookings?
10. [Disaster recovery](reliability/disaster-recovery.md) · How much should we restore?
11. [Reconciliation](reliability/reconciliation.md) · Which obligations expire first?

## At the end of either route

[The desk opens in eight minutes. Which bookings can you honor?](reopening.md) puts a stale room list, a delayed refund and an attractive rollback in the same incident. Then one more customer arrives. Can you promise them a room and still open on time?

The cases are original exercises. Where a result comes from a real test or production account, the lesson distinguishes it from the invented situation. These are lesson designs. Their pacing and usefulness for practicing engineers still need learner testing.

[Curriculum and earlier edition](../README.md) · [Evidence and remaining questions](../../research/extensions/README.md)
