# Distributed Systems · Transfer review

These are editorial judgments and proposed checks for a conversation with a practicing engineer. The examples are constructed. No human learner results or production measurements are implied.

The [introduction](../journey/distributed/introduction.mdx) asks which histories fit the same reply. A lookup can overtake a booking. Changing sides then exposes the record a railway needs before confirming a seat. Ask what the app may do if the reference enables lookup but the railway accepts duplicate bookings.

## [Partial failure and timeouts](../journey/distributed/partial-failure-and-timeouts/lesson.mdx)

Keep the till and final statement. The same empty check under two histories makes the risk of a fresh payment visible. Name the missing, unfinished and completed cases before the clock starts. Contrast repeating an export with repeating its notification.

**Transfer check.** A printer times out after accepting a shipping label. Which evidence proves the parcel has a label? Distinguish submitting the job, printing it and using it. Decide what to investigate before sending another copy.

## [Retries and idempotency](../journey/distributed/retries-and-idempotency/lesson.mdx)

Replace arbitrary key selection with four policies for the same three arrivals. Preserve the paths from calls to charges. The known arrival order explains two superficially identical totals. A shared key and opaque receipts alone cannot establish which request first created a charge.

**Transfer check.** A customer requests two partial refunds of equal value for one order. Which key survives a lost reply and still permits both? Check each authorised refund, its dispatch attempts, the provider’s acceptance history and the retention limit.

## [Webhook acknowledgments](../journey/distributed/webhook-acknowledgments/lesson.mdx)

The commit sequence and restart exercise already let the reader choose what survives success. Keep the crash fixed. Explain why a branch-only job fails for every push yet a current-state mirror can recover with a refresh.

**Transfer check.** A seller wants current parcel locations, then asks for time spent at each depot. Can a fresh scan repair a missed notification in both cases? Identify the history the second promise requires and how long it remains available.

## [Broker delivery and consumer offsets](../journey/distributed/broker-delivery/lesson.mdx)

Keep the replay sequence. Add a report keyed by approval ID to the crash comparison. The replacement can read the same entry twice with one effect even when the checkpoint lives elsewhere. Compare storage cost and a resend at a different offset.

**Transfer check.** An importer updates stock and sends a reorder to a supplier. Which changes can share a transaction? Find a durable pending order, a supplier reference that covers repeats and the first unfinished input before advancing the checkpoint.

## [Replication and read consistency](../journey/distributed/replication-and-read-consistency/lesson.mdx)

Preserve the fixed snapshot, replay positions and two routing decisions. Timing reveals the limit of a guarantee here. Move the worked routing answer after the choice. A permission withdrawal by someone else exposes the limit of the editor’s saved minimum.

**Transfer check.** A customer sees their new address while a shipment still uses the old one. Compare the edit with the fulfilment query’s snapshot, cache and shipment creation time. Would routing only the customer’s reads differently help?

## [Consensus and leader election](../journey/distributed/consensus-and-leader-election/lesson.mdx)

Keep the lost commit notice and distinguish storage, commitment and application. Replace a number comparison with a choice of voting rule. A longer divergent log makes a tempting alternative fail. Contrast a service that delegates schedule safety to a shared database.

**Transfer check.** A failover controller has a majority while the candidate database lacks an acknowledged update. What did that majority actually preserve? Identify evidence of the update and the point where recovery must pause.

## [Fencing stale writers](../journey/distributed/fencing-stale-writers/lesson.mdx)

Keep the two arrival orders and the reversible handover. The same final display can hide different passenger decisions. Pause the successor before its first update, then compare the guarantee needed for a dashboard estimate.

**Transfer check.** A replacement publisher owns a database lease but an older job is already queued at a sign. Where must stale authority be checked? Decide whether the old content can remain visible during handover and what must wait if the sign is unreachable.

## [Cross-shard transactions](../journey/distributed/cross-shard-transactions/lesson.mdx)

Step through the split booking and retain the two possible coordinator decisions. Replace moving the shoot with a choice of transaction boundaries under a broken link and a race. Remove the placement arithmetic. Test whether a local request can meet a weaker promise.

**Transfer check.** A course enrolment needs a seat and must respect a student’s credit limit. Which writes must commit together, and which reads must be protected from competing enrolments? Revisit placement and delayed confirmation if the service only accepts waitlist requests.
