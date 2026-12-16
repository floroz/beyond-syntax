# Which promises survive a change of owner?

16 December 2026 · [Decision register](README.md) · [Uncertain effects](../investigations/uncertain.md) · [Competing claims](../investigations/conflicts.md)

A replacement worker needs to know which refunds remain due. A replacement leader needs to know which bookings are binding. In both cases the dangerous history leaves a perfectly plausible record in one system and a different result in another.

## Messaging and delivery

Kafka's consumer manual describes a batch that reached a database just before its worker died. The next worker can repeat the entire insert because the group still remembers the previous position [K1, K2]. What if each record authorizes money to move?

**Model.** Partition P has a retained record at offset 41 authorizing refund R7 for 2,000 US cents against a 10,000-cent charge. Its next record is at 42. The group has durably saved 41, the next offset to read. Polling advances the live cursor to 42. A replacement starts at the durable cursor. Assume one ordered worker, automatic commits off, no lost durable writes and one successful recovery attempt. Offsets can have gaps. For a real batch use the next position after the completed prefix, never one past unfinished work [K2, K3].

### What a restart sees

**Derivation [K1–K3].** For the moment the effect is an unconditional addition to a local total, initially zero. Saving and adding are individually durable. A crash discards unfinished steps. Resume by applying 41 if due and saving 42.

| Crash point | Durable next | Cents already added | Recovery does | Final cents |
|---|---:|---:|---|---:|
| After poll, before either write | 41 | 0 | Add and advance | 2,000 |
| Save first, crash before adding | 42 | 0 | Skip | 0 |
| Add first, crash before saving | 41 | 2,000 | Add again and advance | 4,000 |
| After both writes in either order | 42 | 2,000 | Skip | 2,000 |
| Either order inside one transaction, crash before commit | 41 | 0 | Retry the transaction | 2,000 |
| Commit both, lose the reply | 42 | 2,000 | Read the saved position and skip | 2,000 |

**Observed locally.** On CPython 3.9.6 with SQLite 3.54.0 in memory, the [check below](#bounded-checks) rolled back unfinished statements at each of 18 boundaries across four schedules, including the initial states. Separate commits produced the zero and double outcomes. Both single-commit schedules recovered to 2,000 at every boundary. This models transaction rollback. It exercises neither power loss nor Kafka failover.

**Three defensible choices.**

- **Database result.** In one transaction check the partition's owner generation and expected cursor, apply the change and advance the cursor. Roll back everything on a failed check. Assign a new generation atomically on transfer. Seek to that store's cursor on assignment. A stranded worker cannot advance it after transfer. This costs a transactional write and serializes progress per partition. A cheaper alternative for independent records is to insert a unique R7 plus its effect atomically, then commit Kafka progress separately. Repeating R7 finds the original result. A reused ID with different terms needs investigation. The business record must survive every allowed replay. A separate “seen” write before the effect recreates the skip [K2, derivation].
- **Kafka result.** For one stable producer identity per processing shard, initialize transactions before resuming consumption. Use a single transaction for output and `sendOffsetsToTransaction` with the next offsets and current consumer group metadata. Commit only on success. A definite abort leaves 41 and no committed output. Refetch the committed position and rewind before processing again. A commit timeout is ambiguous. Retry that commit or close and recover with the same transactional identity. Initialization resolves unfinished prior work. Resume from the resulting committed offset. Require durable topics and `read_committed` readers. Otherwise aborted output can leak. An open transaction can hold up later records in its partition. Producer retry suppression alone cannot recognize a fresh application send [K1–K3].
- **Disposable notification.** Saving first can be reasonable when a separate authoritative scan will independently rediscover every unpaid obligation. A crash then delays detection until the scan. Drop every prompt for a cycle. If any required action becomes undiscoverable, this option fails. For a rebuildable projection, replay into a fresh destination can be preferable to maintaining a permanent receipt for each input [derivation].

A successful Kafka transaction can publish one durable **refund instruction** with the offset. Another consumer reading the instruction still faces a separate decision at the provider. A deliberate rewind, a second group or a second message for R7 at offset 58 can create fresh committed outputs. One committed result per input position does not limit results per business decision [K1–K3].

### When the output is a refund

**Provider contract [S1–S4].** Stripe API v1 can issue several partial refunds against one charge. The remaining balance is a ceiling. For an executed request a retained key returns the stored result, including a 500. Changed parameters can fail. Validation failures and concurrent conflicts before execution do not establish a saved result. Keys can be removed once at least 24 hours old. A removed key behaves as new. A created card refund can remain pending or later fail.

**Worked failure.** Suppose a worker calls the provider inside an open Kafka transaction. Stripe accepts R7, the worker dies before committing, and recovery aborts the transaction. Kafka sees 41. Stripe may already have a refund. Committing 42 before the call reverses the failure and can skip the only request. Neither ordering lets a Kafka abort undo a remote acceptance.

**Recovery design, derived.** Atomically record a pending obligation with the local cursor, or publish that obligation transactionally in Kafka. Before sending, persist one provider key, account and environment, charge, amount, immutable parameters including a correlation ID, and first attempt time for R7. Enforce unique business identity across all intake routes. A recoverable dispatcher claims pending work, rechecks whether it remains authorized, and records the provider refund ID and status when known. A lost claim must be recoverable. A repeated input must leave unfinished work discoverable.

| Knowledge at takeover | Consequence for R7 |
|---|---|
| Worker died before sending | The obligation survives even if intake has advanced to 42. Dispatch it if still authorized. |
| The request may have arrived, reply missing | Within assured retention, retry the same parameters and key in the same scope if the first execution is still wanted. An in-flight conflict warrants waiting. A cached 500 cannot decide the outcome. |
| A refund is recorded as pending | Track that object to resolution. A new refund could reimburse the customer twice. Escalate a confirmed failure for a separately authorized remedy. |
| R7 reappears 30 hours later | A retained local result suppresses it. If that record is lost and the provider has removed the key, another 2,000 can fit into the remaining 8,000. Total refunded becomes 4,000. Removal at exactly 24 hours is unnecessary for this counterexample. |
| A second legitimate refund R8 has the same amount | A charge-and-amount filter would suppress it incorrectly. Give it its own identity and check remaining capacity. |

Once retention is uncertain, stop automatic resubmission. Even the original message might be the late copy. A retry reaches the provider at hour 1, creates R7 and starts retention. If the key has been removed by hour 26, the original arriving then could create another refund. A guarantee needs a bound on all possible arrivals or provider enforcement beyond this key window. Budget from the earliest possible send and include transit and clock uncertainty. List all pages for the charge and reconcile IDs, metadata, amounts and statuses against the obligation and any other issuing paths [S2–S4]. A missing match cannot exclude a delayed request. A later arrival can even cross the retention boundary. Without evidence excluding prior and still-possible execution, keep the case unresolved for finance. A policy allowing duplicates can instead favor speed and fund corrections. That policy changes the promised maximum.

**What changes the choice.** For a full 10,000 refund already completed, the charge ceiling itself rejects a second full refund [S2]. That argument fails for R7. A durable, provider-enforced unique business reference covering every replay would remove the key-expiry counterexample. These sources give no local estimates of late replays, reconciliation labor, duration of customer waits or transaction throughput. A strict limit on duplicate reimbursements can cost an indefinite wait when evidence is unavailable.

## Consensus and elections

**Documented use [C].** Google used Chubby to appoint a GFS primary and to help Bigtable elect and locate a primary. Burrows also describes an old lock holder's delayed message reaching another service after a handoff. These two uses raise separate questions. Where does a booking become binding? Which store can reject a superseded writer?

### A booking in the replicated log

**Model [R].** Fixed Raft voters A, B and C, ordinary crash recovery with stable term, vote and log, no Byzantine faults or membership changes. A majority is two. All start with the same committed prefix through index 40, term 6. Notation `41/7` means index 41, entry term 7. A deterministic state machine checks for collisions and records each request ID and result when applying committed entries in order. A positive reply requires application and success. X claims Studio 4 for [10:00, 11:00) and Y for [11:00, 12:00). Each starts at the stated time and excludes the end. A second request Z for [10:30, 11:30) competes with X. An active claim conflicts when it covers the same room and each start precedes the other end. Assume positive durations and a single time basis.

**Rules.** Each voter grants at most one candidate its vote per term. A higher RPC term advances the receiver's term and demotes an old leader. Compare candidates by last *entry term*, then last index, independently of election term. A leader can advance commitment by counting a majority storing an entry from its own term. That commits its prefix. A follower checks the preceding index and term before accepting an append and replaces a conflicting suffix when the leader supplies the replacement [R, Fig. 2 and §5.4].

| Step | A | B | C | What can be promised |
|---|---|---|---|---|
| Elect A in term 7 | Votes A | Votes A | Votes A | Same prefix. A wins. |
| Replicate X while C lags | Stores 41/7, sees B's success, commits and applies X | Stores 41/7, replies, still knows commitment only through 40 | Ends 40/6 | Client gets yes for X. A's commit notice to B is lost. |
| Isolate A from B and C | Appends Y at 42/7 locally | Ends 41/7 | Ends 40/6 | A lacks a second copy for Y. A client timeout cannot certify a refusal. |
| C times out first in term 8 | Unreachable, still term 7 | Adopts 8, denies C, vote unused | Votes C | C's last term 6 loses to 7 despite election term 8. One vote. |
| B times out next in term 9 | Still isolated | Votes B | Adopts 9, votes B | B's 41/7 beats C's 40/6. Two votes. B has X but may still know commitment only through 40. |
| B adds a no-op at 42/9 | Still has 42/7 | Backs up after C rejects predecessor 41/7 | Matches 40/6, stores 41/7 then 42/9 and replies | B counts B and C at 42/9, applies X through the no-op and advertises commit 42 to C. |
| Z arrives through B | Cannot authorize anything new alone | Replicates Z at 43/9, applies after majority | Stores 43/9 | Z's command commits. Application rejects Z because X occupies the slot. |
| A reconnects | Sees 9, steps down, matches through 41, replaces 42/7 with 42/9 and receives 43/9 | Sends matching suffix and commit information | Rejects any delayed term 7 append | Y disappears from this history. A retry of Y through B can succeed if still free. |

This schedule uses the core election rules and lets A take X as its first term-7 entry. B uses the optional-for-writes blank entry described for establishing read safety in §8. An empty heartbeat alone adds no entry. If C cannot respond after voting, B cannot commit 42 until a majority communicates again. Clients trapped with A wait or reroute. With no communicating pair, nobody can confirm new bookings. Progress requires a sufficiently stable interval for election and replication. Even a leader serving a fresh read needs evidence of current leadership and an applied committed prefix. The paper's read path establishes current-term commitment and checks a majority by heartbeat [R].

**Why X survives.** The write majority A+B and election majority B+C intersect at B. Giving C a vote merely because its election term increased would throw away that protection. Across further terms Raft's leader completeness argument also needs the log comparison and matching-prefix rules. In the paper's five-voter counterexample an old term-2 entry reaches three copies under a later leader, yet a candidate with a conflicting term-3 entry can still win. Committing a current-term successor closes that path [R, Fig. 8]. In our history X was already committed by A. The no-op lets B learn a safe prefix even without A's notice.

**Change one premise.** If A had replied yes for Y after just its own append, the very same repair would erase an acknowledged booking. If a valid reply for X was lost, retrying its original ID returns the recorded answer. A fresh request ID can instead produce an apparent conflict with one's own booking [R, §8, derivation].

### Who can still write after election?

**Rival design.** Keep only the owner in a consensus service. A acknowledges X in its own local database and becomes unreachable before copying X. The other voters can correctly choose B with no record of X. Letting B sell the room now conflicts with A's promise. A safe alternative is to wait for the prior store and verify its history, or require both owners to use a shared durable store that enforces the booking invariant and writer authority. If that store already orders all claims, a separate election may be useful for scheduling work alone. Paying for majority replication of each booking buys failover only within the stated fault model. A tentative receipt can keep intake available at the cost of later refusals.

**Two delivery orders [C, E1, E2, derivation].** Consider an independent destination accepting commands from authorized owners. Assume authentic, increasing grants 7 then 9 for this resource, no reuse after restart. These numbers illustrate application grants. A Raft term by itself is no proof of election. The election has already transferred authority to B. The destination's durable highest observed grant is 6. A delayed command from A and the first business command from B are otherwise valid. Count *accepted actions*, since overwriting a value cannot retract a previous action.

| Arrival after transfer | Atomically accept a grant at least as high as any seen and update maximum | Atomically require the current grant at the mutation |
|---|---|---|
| B9 then A7 | Accept B, set 9, reject A | Accept B, reject A |
| A7 then B9 | Accept A, set 7, then accept B and set 9 | Reject A, accept B |

Even a strict greater-than test admits 7 before 9 here and prevents a second legitimate write by the same owner. Highest observed is sufficient for preventing regression *after this destination has seen 9*. It cannot distinguish “A still owns it” from “B won elsewhere but has sent nothing.” A separate current-owner read followed by a write also fails if ownership changes between them.

**One enforceable boundary.** In etcd, a successful campaign returns a leadership key and its creation revision. Assume distinct sessions, a single election and all times aligned to half hours. In one etcd transaction compare the successful campaign key’s creation revision with the returned value and require version zero for **every** half-hour key covered by the request in that room. Only the success branch inserts all those keys, independent of the leader lease. X takes 10:00 and 10:30. Z needs 10:30 and 11:00, so the entire write fails. A single key for the exact start and end would have let both through. Release the keys together on cancellation only if they still belong to that booking. This model assumes requests fit one transaction. For arbitrary endpoints, guard a versioned per-room schedule and repeat the overlap check on conflict [derivation]. After the former key is deleted, even a recreated key has a different revision. A's transaction fails before or after B's first booking. If A's transaction ordered before deletion, that claim was legitimate and survives. Every writer must use this guard [E1, E2].

For an independent store, a different contract can make a durable transfer at that store the activation point. Install grant 9 there under trusted control and serialize that installation with every mutation. Never lower the installed grant. A delayed installation of 7 would otherwise make a stale write pass even an equality test. Require equality thereafter. B waits for installation before claiming control. A can still act between election and installation, so B must recover those actions too. If rejection must begin at election itself, the two services need a common atomic decision or must withhold writes until authority is established. Checking etcd then sending an unrelated refund cannot meet that guarantee. Even a correctly authorized operation can be repeated within one grant. The [refund identity and recovery rules](#when-the-output-is-a-refund) still apply.

No election deadline, storage latency, deployment failure rate or economic preference follows from these histories. The decisive operational evidence is where the yes is made durable, which writers bypass the guard, and whether an old command is accepted before the new owner has touched the destination.

## When two writers must agree

**Protocol [T, P].** In classic two-phase commit each participant can promise readiness. A coordinator can commit after every participant has prepared, or abort before committing. A prepared writer may hold locks while the decision is unavailable. Agreement leaves a separate question about which concurrent checks can both pass. Serializable execution requires the effects of completed transactions to fit some serial order.

**Constructed case.** Two rooms rely on one instructor. Two transactions both read a free instructor, then each atomically adds a room and instructor reservation under distinct booking IDs. Atomicity alone permits both additions if nothing checks the conflicting reads. Require every writer to check for overlapping active instructor and room bookings in the same serializable transaction as the claims. Now neither possible serial order permits both overlapping approvals. If an attempt definitely aborts for a retryable conflict, rerun the checks. If its outcome is unknown, recover that decision by request ID before creating another.

**Failure test.** West has voted ready and hears nothing. It cannot distinguish an abort before North prepared from a recorded commit delivered only to North. Either unilateral guess fails in one history. Keep that work unresolved until recovery. This is a blocking case for this protocol, with no bound on recovery time and no prediction about how a specific replicated coordinator behaves.

## Bounded checks

Original Python, standard library. Each `|` commits the preceding statements. Stop after every prefix, roll back the open transaction and finish once from the stored position. The second loop enumerates only the two post-transfer orders with one command per grant. It printed accepted grants `[7, 9]` and `[9]` under the highest-seen rule, and `[9]` both times under the current-owner rule. It assumes serialized operations and an authoritative current value. It does not implement a coordination protocol.

```python
import sqlite3

def recover(plan, cut):
    db = sqlite3.connect(":memory:")
    db.executescript("""
        create table state(pos integer, cents integer);
        insert into state values(41,0);
    """)
    def step(code):
        sql = {"O":"cents=cents+2000", "P":"pos=42"}
        db.execute("update state set " + sql[code])
    def state():
        return db.execute("select * from state").fetchone()
    for code in plan[:cut]:
        if code == "|":
            db.commit()
        else:
            step(code)
    db.rollback()
    before = state()
    if before[0] == 41:
        with db:
            step("O")
            step("P")
    after = state()
    db.close()
    return before, after

for plan in ("P|O|", "O|P|", "OP|", "PO|"):
    pairs = [recover(plan, i) for i in range(len(plan)+1)]
    print(plan, sorted(set(pairs)))

for order in ((7,9), (9,7)):
    highest, current = 6, 9
    seen, guarded = [], []
    for token in order:
        if token >= highest:
            highest = token
            seen.append(token)
        if token == current:
            guarded.append(token)
    print(order, seen, guarded)
    assert guarded == [9]
```

## Reading notes

All sources accessed **2026-12-16**. Public, selective reading of the passages below. These are original notes and models. No third-party files or code reproduced. Page-specific redistribution terms were not verified for the published manuals or papers. The Stripe references were returned as public Markdown with some nested parameters collapsed. No account data, provider calls, live broker tests or consensus deployments were used.

- **[K1]** Apache Software Foundation, Apache Kafka 4.1, [Design](https://kafka.apache.org/41/design/design/), page dated 19 December 2025. Consumer position discussion immediately before *Offline Data Load*, then *Message Delivery Semantics*, especially the two consumer crash orders and final transactional paragraphs. Rewind is deliberate functionality. A group offset can participate in the output transaction on Kafka. An abort leaves the saved position intact but a running consumer must restore its own cursor. External destinations need a cooperating mechanism. The document describes possible outcomes, with no frequency for either crash window.
- **[K2]** Apache Software Foundation, [KafkaConsumer](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html), clients 4.1.2. *Offsets and Consumer Position*, *Manual Offset Control* after the database batch example, *Storing Offsets Outside Kafka* and *Reading Transactional Messages*. Poll advances a live position. The separately committed position governs restart. Atomic storage with database results requires restoring the corresponding offset on assignment. A committed reader can be held behind the first open transaction. The database's durability and handling of concurrent previous owners are application assumptions here.
- **[K3]** Apache Software Foundation, [KafkaProducer](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/producer/KafkaProducer.html), clients 4.1.2. Class introduction on application resends, session scope, topic durability and transactional IDs. Method details for `initTransactions`, `sendOffsetsToTransaction(Map, ConsumerGroupMetadata)` and `commitTransaction`, including timeout handling. Recovery can abort an unfinished transaction or wait for completion already started. Group metadata improves fencing. Offset acknowledgement precedes the transaction decision. A timed-out commit may already be completing. No API here enrolls an HTTP provider.
- **[S1]** Stripe, [Idempotent requests](https://docs.stripe.com/api/idempotent_requests), live API reference, v1 paragraphs on saved responses, parameter matching, removal and concurrent conflicts. No page date shown. Distinguishes execution beginning from rejection before execution. Removed keys permit fresh execution and retained failures may replay. No precise removal instant or assurance of success after a transport failure. Excludes the page's different v2 behavior.
- **[S2]** Stripe, [Create a refund](https://docs.stripe.com/api/refunds/create), live API v1, undated. Opening rules on multiple partial refunds, parameters `amount`, `charge`, `metadata`, and *Returns*. The charge bounds the total and metadata can carry a reference. It can also be edited. The documented ceiling supplies no uniqueness check for a merchant's obligation.
- **[S3]** Stripe, [List all refunds](https://docs.stripe.com/api/refunds/list), live API v1, undated. Introductory ordering and ten-item charge display, `charge`, `limit`, `starting_after`, *Returns*. A charge-filtered paginated search can locate existing outcomes beyond the embedded list. No guarantee that an in-flight action would already appear.
- **[S4]** Stripe, [Refund and cancel payments](https://docs.stripe.com/refunds), live guide, undated. Opening balance and sandbox paragraphs, *Handle failed refunds* and dispute row of failure table. Card refunds can wait on available balance. Returned funds and disputes can require a different remedy. Provider creation alone cannot certify customer receipt. Method and sandbox differences limit transfer.
- **[R]** Diego Ongaro and John Ousterhout, Stanford University, [In Search of an Understandable Consensus Algorithm, extended version](https://raft.github.io/raft.pdf), 20 May 2014. Figure 2, printed p. 4, covers persistent votes, term transitions, matching, commit and reply rules. §§5.2–5.4.3, especially Figures 8–9, explain failed elections, suffix repair, old-term replication and the intersection argument. §8, p. 13, covers lost replies, command serials, no-op commitment and heartbeat checks for reads. This is the protocol argument. Our three-voter schedule excludes reconfiguration, snapshots and storage corruption.
- **[C]** Mike Burrows, Google, [The Chubby lock service for loosely-coupled distributed systems](https://static.usenix.org/events/osdi06/tech/full_papers/burrows/burrows_html/index.html), USENIX OSDI 2006. §1 GFS and Bigtable examples, §2.3 lock generation, §2.4 *Locks and sequencers* from the delayed request example through lock delay. The implementer separates advisory ownership from enforcement at another service, describes cache and last-observed checks and calls delay an imperfect fallback. The reversed arrival order above is our counterexample to a stronger requirement. It is not a reported Google incident.
- **[E1]** etcd project, [API reference for concurrency](https://etcd.io/docs/v3.5/dev-guide/api_concurrency_reference_v3/), v3.5, 9 April 2022. Election service `Campaign`, `CampaignRequest.lease`, `LeaderKey.key` and `LeaderKey.rev`. The client receives an ownership key with a creation revision that can guard transactions. Deleting the key ends that ownership. An application election is distinct from the internal election among database replicas.
- **[E2]** etcd project, [etcd API](https://etcd.io/docs/v3.5/learning/api/), v3.5, 6 April 2024. Transaction section on atomic comparisons, `Compare` targets and `TxnRequest` branches, plus the opening of the lease section. A single transaction can condition writes on both a creation revision and absence of another key. Lease expiry deletes attached keys. This covers the etcd key space alone.
- **[T]** Jim Gray and Leslie Lamport, [Consensus on Transaction Commit](https://arxiv.org/pdf/cs/0408036), arXiv v1, 14 August 2004, §§2–3.1, Figure 2 and abort paragraph. Distinguishes progress from agreement and describes the prepare votes and coordinator decision. The two silent histories are deductions under classic two-phase commit.
- **[P]** PostgreSQL Global Development Group, PostgreSQL 18, [Transaction Isolation](https://www.postgresql.org/docs/18/transaction-iso.html), opening definition and §13.2.3, and [PREPARE TRANSACTION](https://www.postgresql.org/docs/18/sql-prepare-transaction.html), *Notes* on retained locks. These document serializability and the cost of waiting in one engine. Two independent databases set to Serializable do not thereby furnish one global serial order.
