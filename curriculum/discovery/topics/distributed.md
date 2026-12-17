# Distributed Systems

**20% of editorial effort.** What can one participant promise when another can keep working out of sight?

**Entry.** Start with a working reservation service. Know what confirms a place, which records must change together and what demand remains after cheaper capacity fixes. A timeout can happen at any scale. Placing this discipline after Performance lets us price retries, replica reads and distributed writes against the same peak.

## Topic progression

### Remote calls, partial failure and network timeouts

The reservation now requires a deposit from an external payment provider. Apply the distinction between acceptance and confirmation from Architecture. Once the call crosses a network, the same timeout can hide a lost request, a charge in progress or a completed charge. Decide when to return a pending result, what evidence would justify rejection and who will follow up after the caller leaves.

**Supported.** The [three payment histories](../../../research/investigations/uncertain.md#two-histories-and-a-third-possibility) explain the ambiguity. The [review](../../../research/review/effects.md#uncertain-effects) leaves the reported seller incident unresolved. Attributing a real failure would require linked dispatch, processor and settlement records.

### Retries and idempotency

An unknown result leaves a choice between trying again and checking what happened. Preserve the purchase identity across restarts. Bound retries by the provider’s duplicate protection, remaining capacity and the buyer’s continuing authorization. After withdrawal even a perfectly deduplicated retry could create the first charge.

**Supported.** The [restart and withdrawal comparison](../../../research/investigations/uncertain.md#follow-one-purchase-across-a-restart) depends on a specific provider contract. For another integration, verify how it handles simultaneous attempts and a delayed retry after it can discard the key.

### Messaging and delivery guarantees

Now the processor sends a webhook and the reservation service decides when to acknowledge it. Required work must survive a crash even if the sender stops retrying. A refresh can rebuild today’s guest list but cannot establish every change owed to an audit log. Distinguish duplicate deliveries from duplicate business effects.

**Partial.** [Mail and webhook receipts](../../../research/investigations/uncertain.md#who-may-discard-the-last-copy) and [missing transitions](../../../research/investigations/recovery.md#is-reconstructing-today-enough) support that distinction. [Broker guarantees](../../../research/exploration/communication.md#primary-evidence-notes) remain exploratory. Trace a consumer crash on either side of saving its position and compare local output with an external refund.

### Replication and read consistency

A durable handoff can still leave the next reader behind. Decide which reports may lag and when to guarantee that customers see their own changes (read-your-writes). Compare waiting for replay on the answering replica, taking a fresh primary read and reporting a delay. For [document access](../../../research/knowledge/freshness.md#when-a-newer-number-is-insufficient), seeing your own last edit cannot establish whether someone else has since revoked permission.

**Supported.** The [three stale reads](../../../research/review/placement.md#read-consistency--three-histories-and-a-failed-remedy) separate replica lag from a late cache fill and an old snapshot. Choosing a route still needs replay delay at the time of the read and measured fallback load at peak.

### Coordination, consensus and leader election

Promoting a replica changes who may confirm places. Controllers can agree on a leader without holding the bookings themselves. Before enabling writes, establish that the successor has the promised history and that the destination rejects the former leader’s delayed writes, even before the successor’s first write.

**Partial.** [GitHub’s controller election](../../../research/investigations/recovery.md#what-could-the-responder-defend-at-github) and [both arrival orders](../../../research/review/effects.md#conflicting-claims) expose separate risks. The missing comparison is a specific consensus protocol’s election and commit rules under a network partition, including when writes must wait and how they resume.

### Sharding and cross-shard transactions

With one writer’s authority clear, decide whether to divide it. Take Data’s candidate keys and Performance’s remaining demand. Map venues to independent writers, account for the busiest venue and reports that query every writer, then stall one. Two venues can still promise the [same instructor](../../../research/investigations/conflicts.md#when-two-different-rooms-must-compete). Keep competing bookings together, enforce the staffing limit in a serializable transaction across owners or reject the split.

**Supported.** The [placement comparison](../../../research/investigations/placement.md#can-the-proposed-owners-carry-it) and [audit](../../../research/review/placement.md#sharding--preserve-the-decision-narrow-two-claims) support rejecting a bad layout. To endorse one, compare it with moving whole table groups under the same peak, measure cross-owner commits during failure and show where the next growing venue can move.

## Exit to Reliability and Production Engineering

Defend which operations can proceed independently, which must wait and which outcomes remain owed. Hand over the proposed ownership map, evidence of accepted work and conditions for a safe transfer. Reliability owns the migration, interruption, rollback and recovery decisions.

**Highest priority gap.** Follow one acknowledged booking through a partition, election and delayed former-leader write. Establish which records each voter holds and which writes each destination accepts. Defer comparisons of consensus algorithms and offline multi-writer conflict resolution until the service needs those choices.

[← Performance and Scalability](performance.md) · [All six disciplines](README.md) · [Reliability and Production Engineering →](reliability.md)
