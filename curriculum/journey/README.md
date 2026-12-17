# Engineering systems, one decision at a time

**41 independent lessons in six disciplines, plus a [closing incident](reopening/lesson.mdx).** Pick a question that came up at work, follow the [four-week selection](month.md) or read the whole sequence. Each lesson supplies its own problem, assumptions and worked answer.

If you can follow a function call or a request and do basic arithmetic, you can start anywhere. The examples work on paper. Sections marked *Optional* let you explore a harder case or inspect the code behind a decision.

Pause at each exercise. Make a choice and predict a result you can check. Then change one assumption. Would you make the same choice at work? If you’re reading on paper, you’ll find a worked answer below each exercise.

## Reviewing the interactions

Open [Module boundaries and coupling](http://127.0.0.1:5173/curriculum/architecture/module-boundaries). Undo the importer edit. What can you fix by sharing just the minimum break? Try entering shifts in either order. Then decide which code should ask the supervisor for a reason. Check your reasoning against the [manuscript](architecture/module-boundaries/lesson.mdx) and the [exercise brief](architecture/module-boundaries/exercises/break-window/prompt.md).

Open [Tail latency and throughput](performance/tail-latency-and-throughput/lesson.mdx) in the [running app](http://127.0.0.1:5173/curriculum/performance/tail-latency-and-throughput). Follow player 3 through the queue. Switch from tournament players to the test script. Why does the same lookup now meet the deadline? Switch back to the players and compare the two versions. Which one would you run for the tournament?

Compare the [illustration brief](performance/tail-latency-and-throughput/illustrations/player-three/prompt.md) and [exercise brief](performance/tail-latency-and-throughput/exercises/arrival-pattern/prompt.md) with what you saw. Each `<Illustration>` or `<Exercise>` ID names a folder under `illustrations/` or `exercises/` beside the lesson. Its `prompt.md` describes the intended behavior. The adjacent `Illustration.tsx` or `Exercise.tsx` implements it.

See the [authoring decision](../../docs/adr/0003-mdx-lesson-authoring.md) for how the app uses these files and the [review reports](../reviews/README.md) for questions to try with readers. The `<Editorial>` block keeps sources and route links available here in the repository.

## The full sequence

### 1 · [Software Architecture and Design](architecture/README.md)

[Introduction](architecture/introduction.mdx) · A function returns “success”. What can the caller do next? Decide what you can safely change without breaking the code that depends on you.

1. [API contracts](architecture/api-contracts/lesson.mdx) · Can an app promise you won’t be charged after you cancel?
2. [Module boundaries and coupling](architecture/module-boundaries/lesson.mdx) · Which timecard rules should the form and spreadsheet importer share?
3. [Library compatibility](architecture/library-compatibility/lesson.mdx) · How could a library upgrade make one click buy two gift cards?
4. [Asynchronous handoffs](architecture/asynchronous-handoffs/lesson.mdx) · Can you say “Saved” before the email receipt goes out?
5. [Process and service boundaries](architecture/service-boundaries/lesson.mdx) · Should a broken PDF renderer bring down the invoicing app?

### 2 · [Concurrency and Execution](concurrency/README.md)

[Introduction](concurrency/introduction.mdx) · Why does a screen freeze while a file downloads? Learn to keep work moving and protect the data different tasks share.

1. [Event loops, threads and processes](concurrency/execution-models/lesson.mdx) · Can a server report progress while it waits for a download?
2. [Atomicity and locks](concurrency/atomic-check-and-claim/lesson.mdx) · Can two upload connections claim the same part of a file?
3. [Contention and deadlock](concurrency/contention-and-deadlock/lesson.mdx) · Are the kiosks busy or will they wait for each other forever?
4. [Borrowed memory and retention](concurrency/borrowed-memory/lesson.mdx) · How did one parcel end up with another parcel’s destination?
5. [Cancellation and cleanup](concurrency/cancellation-and-cleanup/lesson.mdx) · Is it safe to reuse memory while a recorder waits for audio?

### 3 · [Data Systems](data/README.md)

[Introduction](data/introduction.mdx) · How do you change one record without accidentally changing another? See how the way you store data affects every edit and every report.

1. [Tables, keys and constraints](data/records-and-room-conflicts/lesson.mdx) · How do you move just one of two identical offers?
2. [Transactions and isolation](data/transactions-and-isolation/lesson.mdx) · Could two schedulers book the same power meter at once?
3. [Joins, grouping and counts](data/joins-and-counts/lesson.mdx) · How do you stop a join from counting the same minutes twice?
4. [Indexes and query plans](data/indexes-and-query-plans/lesson.mdx) · Why use an index for one room but scan the table for a whole building?
5. [Snapshots and cache invalidation](data/snapshots-and-cache-fills/lesson.mdx) · Why does the shop still show the old price after a sale starts?
6. [Partition keys and sharding](data/partition-keys-and-sharding/lesson.mdx) · Can two shops share stock safely if you split their orders across databases?

### 4 · [Performance and Scalability](performance/README.md)

[Introduction](performance/introduction.mdx) · One ticket purchase takes a second. Can ten fans buy tickets at once and all hear back within three seconds? Trace where requests wait and decide when more servers will help.

1. [Tail latency and throughput](performance/tail-latency-and-throughput/lesson.mdx) · How can a speed test miss the people who wait longest?
2. [Worker and connection pools](performance/worker-and-connection-pools/lesson.mdx) · Why is a chart still loading when the processor is barely busy?
3. [Backpressure and admission](performance/backpressure-and-admission/lesson.mdx) · Should a cyclist’s directions wait behind a list of repair shops?
4. [Vertical and horizontal scaling](performance/vertical-and-horizontal-scaling/lesson.mdx) · Would you buy a bigger database server or add more app servers?
5. [Load balancing](performance/load-balancing/lesson.mdx) · Should the gallery send the next photo to the server with fewer unfinished requests?
6. [Capacity planning](performance/capacity-planning/lesson.mdx) · Can the forum afford to wait another month before expanding?

### 5 · [Distributed Systems](distributed/README.md)

[Introduction](distributed/introduction.mdx) · A request went out and no reply came back. When is it safe to try again? Work out what each machine knows before risking a duplicate payment.

1. [Partial failure and timeouts](distributed/partial-failure-and-timeouts/lesson.mdx) · Can a card payment go through after the till stops waiting?
2. [Retries and idempotency](distributed/retries-and-idempotency/lesson.mdx) · Is this a second donation or another attempt to send the first?
3. [Webhook acknowledgments](distributed/webhook-acknowledgments/lesson.mdx) · When can you tell the sender you’ll build the code they pushed?
4. [Broker delivery and consumer offsets](distributed/broker-delivery/lesson.mdx) · How do you restart a report without counting lunch twice?
5. [Replication and read consistency](distributed/replication-and-read-consistency/lesson.mdx) · Can an editor see their own save while visitors still see an older profile?
6. [Consensus and leader election](distributed/consensus-and-leader-election/lesson.mdx) · Will a confirmed concert keep its slot if another server takes over?
7. [Fencing stale writers](distributed/fencing-stale-writers/lesson.mdx) · How do you stop an old message from changing the train platform back?
8. [Cross-shard transactions](distributed/cross-shard-transactions/lesson.mdx) · How do you book both a studio and an actor, or neither?

### 6 · [Reliability and Production Engineering](reliability/README.md)

[Introduction](reliability/introduction.mdx) · Your servers look healthy, but can customers finish checking out? Learn to spot trouble, limit the damage and tell when it’s safe to reopen.

1. [Service levels and monitoring](reliability/service-levels/lesson.mdx) · Is checkout fast if the server replies before the price appears?
2. [Paging and incident response](reliability/paging/lesson.mdx) · Should one late ride offer wake the engineer on call?
3. [Observability and diagnosis](reliability/diagnosis/lesson.mdx) · Which logs would explain why a closed trail still looked open?
4. [Failure isolation and circuit breakers](reliability/failure-isolation/lesson.mdx) · Why should a payment outage stop you from seeing your files?
5. [Staged deployment](reliability/staged-deployment/lesson.mdx) · Did a small rollout actually test the new Welsh translation?
6. [Live migration](reliability/live-migration/lesson.mdx) · Can listeners keep editing playlists while you move the database?
7. [Cutover](reliability/cutover/lesson.mdx) · Can you switch databases before customers need their points again?
8. [Rollback](reliability/rollback/lesson.mdx) · Can yesterday’s checkout handle today’s partial refunds?
9. [Redundancy and failover](reliability/failover/lesson.mdx) · Can a backup server take over without giving away a name twice?
10. [Disaster recovery](reliability/disaster-recovery/lesson.mdx) · How do you undo a deletion without losing the edits that followed?
11. [Reconciliation](reliability/reconciliation/lesson.mdx) · The queue is empty. Did every passenger get a voucher?

## Closing incident

[What can resume now, and what still needs an owner?](reopening/lesson.mdx) Make a recovery decision with incomplete information. Revise it as the evidence changes, then compare your handover with a worked response. You can try the incident on its own.

[Curriculum](../README.md) · [Evidence and reading notes](../../research/knowledge/README.md)
