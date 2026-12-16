# Distributed Systems review · 16 December 2026

Reviewed the [journey index and all eight lessons](../../../curriculum/journey/distributed/README.md), the [extension](../distributed.md) and their linked case notes on payment, recovery, competing claims, placement and freshness. This is a post-draft comparison. The following changes are editorial judgments tested against the stated desk contract.

## Findings and changes

| Lesson | Case that changes the answer |
|---|---|
| Timeouts | A callback at 09:15 can leave the receipt undecided. Kept the decision due and split late payment by continued consent and room availability. |
| Retries | The retry can arrive first. A delayed original can outlive retention. Added a recoverable checkout reference, the inconclusive error branch and a bound covering all copies. |
| Webhooks | The receiver can lose its own commit reply. Allowed acknowledgment after verifying durable work and tested a refund completion arriving ahead of a stale payment event. |
| Broker delivery | Saving past an unfinished record skips it. Added the batch counterexample and recovery after an ambiguous database commit. Kept position, obligation and provider outcome separate. |
| Replication | A higher number on another history can omit Jo’s commit. Added that failure and a one-millisecond reversal on the same history. |
| Consensus | Election success alone supplies neither a committed new entry nor a fresh read. Cut the link after the vote. In the extension an exact interval key missed partial overlaps, so the worked guard now covers every occupied half hour under explicit alignment assumptions. |
| Fencing | A delayed installation can lower authority and undo protection. Made the installed grant distinct from the last pass issued and tested stale installation and a second valid pass. |
| Cross-shard transactions | A prepared writer sees silence after either outcome. Distinguished agreement from serial execution, compared placements and charged the proposed design for extra work. |

## Independent checks

- Re-executed the extension’s SQLite example on CPython 3.9.6, SQLite 3.54.0. Across 18 cut points the two separate-commit schedules admitted 0 or 4,000 cents respectively in addition to the correct 2,000. Both atomic orders always recovered to 2,000. This repeats the author’s model, with no power loss or broker.
- Independently permuted one grant-7 action and two distinct grant-9 actions. Strictly increasing grants discard one valid 9 in all six orders. A 7 passes in the two orders where it comes first. The extension’s nondecreasing check differs on equal grants. Its original two orders still reproduce.
- Modeled occupied minutes as integer sets. In either serial order the overlapping classes reserve only 60 minutes after refusal. Adjacent classes reserve 120. For placement, pin North to writer 1 and enumerate the other three venues’ assignments to two nonempty writers. Adding 12 per writer gives two feasible splits at North 58 (88/84 and 96/76). At 72 the minimum peak is 102. Three writers can reach 84. These are additive bounds before coordination costs.
- The short-read budget leaves `25 − 10 = 15` ms for replay. Eight additional reads need eight available starts by then. The retry budget leaves `100 − 80 = 20` calls before lookups. Neither calculation measures a deployment.

## Primary passages reopened

Selective public reading on 16 December 2026. The [extension’s reading notes](../distributed.md#reading-notes) give editions and fuller attribution. No vendor services or live data were exercised.

- Square Community, [Duplicated transactions during Square outage](https://community.squareup.com/t5/Payments-Troubleshooting/Duplicated-transactions-during-square-outage/m-p/677887), 21 August 2023, original post. The seller describes an empty account view, a repeat attempt and a refund. No independent settlement record was available.
- Stripe, [Idempotent requests](https://docs.stripe.com/api/idempotent_requests), v1 execution, retention and parameter paragraphs, [Advanced error handling](https://docs.stripe.com/error-low-level), *Server errors*, [Create a refund](https://docs.stripe.com/api/refunds/create), opening partial-refund rule, and [Webhooks](https://docs.stripe.com/webhooks), *Manual retries*, *Event ordering* and *Handle duplicate events*. Undated live guides. These establish possible histories, without a precise key deletion time or a settlement guarantee.
- Apache Kafka 4.1.2, [KafkaConsumer](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html), *Storing Offsets Outside Kafka*, and [KafkaProducer](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html), `sendOffsetsToTransaction`. Atomic progress depends on the participating store. It cannot cover a separate HTTP effect.
- PostgreSQL 18, [Write Ahead Log](https://www.postgresql.org/docs/18/runtime-config-wal.html), `synchronous_commit` and `remote_apply`, [Transaction Isolation](https://www.postgresql.org/docs/18/transaction-iso.html), serial order definition, and [PREPARE TRANSACTION](https://www.postgresql.org/docs/18/sql-prepare-transaction.html), *Notes* on locks. These separate durable bytes from query visibility and local guarantees from cross-shard requirements. Gray and Lamport, [Consensus on Transaction Commit](https://arxiv.org/pdf/cs/0408036), 2004, §§2–3.1, describe the coordinator and abort paths. No deadline follows.
- Ongaro and Ousterhout, [Raft](https://raft.github.io/raft.pdf), 2014, Fig. 2, §§5.4 and 8, cover voting, older entries and reads. GitHub, [October 21 post-incident analysis](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/), 2018, *Background* and 22:52 UTC, reports an Orchestrator majority and unreplicated MySQL writes. It does not show a Raft log losing a committed entry.
- Burrows, [Chubby](https://static.usenix.org/events/osdi06/tech/full_papers/burrows/burrows_html/index.html), 2006, §2.4, and etcd 3.5, [Election](https://etcd.io/docs/v3.5/dev-guide/api_concurrency_reference_v3/), `Campaign` and `LeaderKey.rev`, and [Transactions](https://etcd.io/docs/v3.5/learning/api/), comparisons and branches. The guarded booking is a deduction within one key space. Independent doors need their own enforcement.

## Remaining limits

No measured throughput, bounded transit time, fairness or provider settlement deadline. The pass example assumes activation happens inside the guarded service. Offline doors and irreversible external actions need separate analysis. No ID or sequence changes proposed. The register can link the new [two-writer comparison](../distributed.md#when-two-writers-must-agree) for the distinction between atomic commitment and isolation.
