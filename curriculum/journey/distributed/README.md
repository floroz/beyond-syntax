# Distributed Systems

A request went out and no reply came back. When is it safe to try again? Work out what each machine knows before risking a duplicate payment.

[Start with the introduction](introduction.mdx)

| Lesson | Question |
|---|---|
| 1. [Partial failure and timeouts](partial-failure-and-timeouts/lesson.mdx) | Can a card payment go through after the till stops waiting? |
| 2. [Retries and idempotency](retries-and-idempotency/lesson.mdx) | Is this a second donation or another attempt to send the first? |
| 3. [Webhook acknowledgments](webhook-acknowledgments/lesson.mdx) | When can you tell the sender you’ll build the code they pushed? |
| 4. [Broker delivery and consumer offsets](broker-delivery/lesson.mdx) | How do you restart a report without counting lunch twice? |
| 5. [Replication and read consistency](replication-and-read-consistency/lesson.mdx) | Can an editor see their own save while visitors still see an older profile? |
| 6. [Consensus and leader election](consensus-and-leader-election/lesson.mdx) | Will a confirmed concert keep its slot if another server takes over? |
| 7. [Fencing stale writers](fencing-stale-writers/lesson.mdx) | How do you stop an old message from changing the train platform back? |
| 8. [Cross-shard transactions](cross-shard-transactions/lesson.mdx) | How do you book both a studio and an actor, or neither? |

[← Performance and Scalability](../performance/README.md) · [Full sequence](../README.md) · [Reliability and Production Engineering →](../reliability/README.md)
