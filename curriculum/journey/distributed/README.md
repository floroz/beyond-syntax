# Distributed Systems

A caller and a remote worker each see a different piece of an operation. The caller knows how long it waited. The worker knows which instructions it ran. What would let one safely act on the other's behalf?

Begin with a single request. Add repeated attempts and messages that can outlive their senders. Then ask how machines share data, choose a leader and reach decisions together.

| Lesson | Question |
|---|---|
| 1. [Partial failure and timeouts](partial-failure-and-timeouts/lesson.mdx) | Which remote outcomes fit the caller's observations? |
| 2. [Retries and idempotency](retries-and-idempotency/lesson.mdx) | When is another attempt safe and still wanted? |
| 3. [Webhook acknowledgments](webhook-acknowledgments/lesson.mdx) | What does a successful response let an event sender forget? |
| 4. [Broker delivery and consumer offsets](broker-delivery/lesson.mdx) | Where should a consumer resume after a crash? |
| 5. [Replication and read consistency](replication-and-read-consistency/lesson.mdx) | Which reads can a copy serve, and how fresh must it be? |
| 6. [Consensus and leader election](consensus-and-leader-election/lesson.mdx) | Which decisions survive a change of leader? |
| 7. [Fencing stale writers](fencing-stale-writers/lesson.mdx) | When does a former writer lose the power to act? |
| 8. [Cross-shard transactions](cross-shard-transactions/lesson.mdx) | When do independent writers need to decide together? |

[← Performance and Scalability](../performance/README.md) · [Full sequence](../README.md) · [Reliability and Production Engineering →](../reliability/README.md)
