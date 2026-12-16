# Engineering systems, one decision at a time

**41 independent lessons in six disciplines, plus a [closing incident](reopening/lesson.mdx).** Pick a question that came up at work, follow the [four-week selection](month.md) or read the whole sequence. Each lesson supplies its own problem, assumptions and worked answer.

If you can follow a function call or a request and do basic arithmetic, you can start anywhere. The examples work on paper. Sections marked *Optional* let you explore a harder case or inspect the code behind a decision.

As you read, predict something you could check. Which handler runs? How many rows come back? When can the last request finish? Then test what happens when one condition changes.

When working on paper, pause at each exercise before reading the worked answer.

## Reviewing the proposed interactions

Look for an `<Exercise>` in a lesson or the closing incident. Its ID points to `exercises/<id>/prompt.md` in the same folder. For example, compare the [benchmark exercise](performance/tail-latency-and-throughput/exercises/tournament-latency/prompt.md) with the [question and worked answer](performance/tail-latency-and-throughput/lesson.mdx). What could you change on screen, and what would you see that might change your mind?

Each prompt is a brief for an author or an LLM. A reviewed implementation lives beside it in `Exercise.tsx`. See the [authoring decision](../../docs/adr/0003-mdx-lesson-authoring.md) for how the app uses these files. The `<Editorial>` block at the end of each essay keeps sources and route links available here in the repository.

## The full sequence

### 1 · [Software Architecture and Design](architecture/README.md)

[Introduction](architecture/introduction.mdx) · A function returns “success”. What can the caller do next? Decide what you can safely change without breaking the code that depends on you.

1. [API contracts](architecture/api-contracts/lesson.mdx) · Can an app promise you won’t be charged after you cancel?
2. [Module boundaries and coupling](architecture/module-boundaries/lesson.mdx) · Which changes should require callers to edit their code?
3. [Library compatibility](architecture/library-compatibility/lesson.mdx) · How can an upgrade change behavior without changing a call site?
4. [Asynchronous handoffs](architecture/asynchronous-handoffs/lesson.mdx) · What has to happen before you can reply and finish work later?
5. [Process and service boundaries](architecture/service-boundaries/lesson.mdx) · What would a separate process or an independent release buy?

### 2 · [Concurrency and Execution](concurrency/README.md)

[Introduction](concurrency/introduction.mdx) · Why does a screen freeze while a file downloads? Learn to keep work moving and protect the data different tasks share.

1. [Event loops, threads and processes](concurrency/execution-models/lesson.mdx) · Can a server report progress while it waits for a download?
2. [Atomicity and locks](concurrency/atomic-check-and-claim/lesson.mdx) · Which steps must appear indivisible to a competitor?
3. [Contention and deadlock](concurrency/contention-and-deadlock/lesson.mdx) · Can any of the waiting operations make progress?
4. [Borrowed memory and retention](concurrency/borrowed-memory/lesson.mdx) · How long will a value stay valid, and what will it keep alive?
5. [Cancellation and cleanup](concurrency/cancellation-and-cleanup/lesson.mdx) · When can a resource be reused after a timeout?

### 3 · [Data Systems](data/README.md)

[Introduction](data/introduction.mdx) · How do you change one record without accidentally changing another? See how the way you store data affects every edit and every report.

1. [Tables, keys and constraints](data/records-and-room-conflicts/lesson.mdx) · How do you move just one of two identical offers?
2. [Transactions and isolation](data/transactions-and-isolation/lesson.mdx) · What can concurrent changes do to a rule that spans rows?
3. [Joins, grouping and counts](data/joins-and-counts/lesson.mdx) · When tables meet, how many times should each item count?
4. [Indexes and query plans](data/indexes-and-query-plans/lesson.mdx) · How much work does a query do, and is an index worth maintaining?
5. [Snapshots and cache invalidation](data/snapshots-and-cache-fills/lesson.mdx) · Which version of the data did a read actually see?
6. [Partition keys and sharding](data/partition-keys-and-sharding/lesson.mdx) · How would a split distribute load and affect checks across records?

### 4 · [Performance and Scalability](performance/README.md)

[Introduction](performance/introduction.mdx) · Your app is fast when you’re the only one using it. What happens when everyone signs in at once? Find out where people wait and whether adding servers would help.

1. [Tail latency and throughput](performance/tail-latency-and-throughput/lesson.mdx) · How can a speed test miss the people who wait longest?
2. [Worker and connection pools](performance/worker-and-connection-pools/lesson.mdx) · Which resource is a queued job waiting for?
3. [Backpressure and admission](performance/backpressure-and-admission/lesson.mdx) · Who should wait when work arrives faster than it can finish?
4. [Vertical and horizontal scaling](performance/vertical-and-horizontal-scaling/lesson.mdx) · When would a larger machine help more than additional machines?
5. [Load balancing](performance/load-balancing/lesson.mdx) · What can a routing policy change about completion times?
6. [Capacity planning](performance/capacity-planning/lesson.mdx) · How far ahead of demand do you need to act?

### 5 · [Distributed Systems](distributed/README.md)

[Introduction](distributed/introduction.mdx) · A request went out and no reply came back. When is it safe to try again? Work out what each machine knows before risking a duplicate payment.

1. [Partial failure and timeouts](distributed/partial-failure-and-timeouts/lesson.mdx) · Can a card payment go through after the till stops waiting?
2. [Retries and idempotency](distributed/retries-and-idempotency/lesson.mdx) · When is another attempt safe and still wanted?
3. [Webhook acknowledgments](distributed/webhook-acknowledgments/lesson.mdx) · What does a successful response let an event sender forget?
4. [Broker delivery and consumer offsets](distributed/broker-delivery/lesson.mdx) · Where should a consumer resume after a crash?
5. [Replication and read consistency](distributed/replication-and-read-consistency/lesson.mdx) · Which reads can a copy serve, and how fresh must it be?
6. [Consensus and leader election](distributed/consensus-and-leader-election/lesson.mdx) · Which decisions survive a change of leader?
7. [Fencing stale writers](distributed/fencing-stale-writers/lesson.mdx) · When does a former writer lose the power to act?
8. [Cross-shard transactions](distributed/cross-shard-transactions/lesson.mdx) · When do independent writers need to decide together?

### 6 · [Reliability and Production Engineering](reliability/README.md)

[Introduction](reliability/introduction.mdx) · Your servers look healthy, but can customers finish checking out? Learn to spot trouble, limit the damage and tell when it’s safe to reopen.

1. [Service levels and monitoring](reliability/service-levels/lesson.mdx) · Is checkout fast if the server replies before the price appears?
2. [Paging and incident response](reliability/paging/lesson.mdx) · When would interrupting someone change the outcome?
3. [Observability and diagnosis](reliability/diagnosis/lesson.mdx) · Which observation could distinguish competing explanations?
4. [Failure isolation and circuit breakers](reliability/failure-isolation/lesson.mdx) · How much work can a struggling dependency safely take?
5. [Staged deployment](reliability/staged-deployment/lesson.mdx) · What does a small release tell you about a wider rollout?
6. [Live migration](reliability/live-migration/lesson.mdx) · Can data move safely while it is still changing?
7. [Cutover](reliability/cutover/lesson.mdx) · When is there enough time to switch writers and verify the result?
8. [Rollback](reliability/rollback/lesson.mdx) · Which operations can an earlier release still perform correctly?
9. [Redundancy and failover](reliability/failover/lesson.mdx) · What must a standby prove before it takes over?
10. [Disaster recovery](reliability/disaster-recovery/lesson.mdx) · Which state should a restore recover, and how long will it take?
11. [Reconciliation](reliability/reconciliation/lesson.mdx) · Which obligations remain open when records disagree?

## Closing incident

[What can resume now, and what still needs an owner?](reopening/lesson.mdx) Make a recovery decision with incomplete information. Revise it as the evidence changes, then compare your handover with a worked response. You can try the incident on its own.

[Curriculum and earlier edition](../README.md) · [Evidence and reading notes](../../research/knowledge/README.md)
