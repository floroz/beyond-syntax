# Distributed Systems

A customer asks, “Did you charge me?” The clerk can see a timeout, the bank can see a payment and the room may already belong to someone else. Which answer can you stand behind?

Begin with a desk that can commit a reservation correctly in one database. A receipt means the desk owes a decision. A confirmation grants exclusive use of a room for `[start, end)`. Two active confirmations for that room can meet at an endpoint but must never overlap.

For an incident, start at the symptom below. To follow the full story, track what each handoff leaves behind. Can a replacement worker finish the job? Can the previous worker still change the result?

| When you need to… | Read |
|---|---|
| Answer a customer after a payment call times out | 1. [Partial failure and network timeouts](partial-failure-and-timeouts.md) |
| Restart a worker without creating an unwanted charge | 2. [Retries and idempotency](retries-and-idempotency.md) |
| Decide when an event sender may stop trying | 3. [Webhook acknowledgments](webhook-acknowledgments.md) |
| Account for a missing or repeated refund after a crash | 4. [Broker delivery guarantees and consumer offsets](broker-delivery.md) |
| Send reads to a copy without losing sight of a confirmation | 5. [Replication and read consistency](replication-and-read-consistency.md) |
| Decide who can accept bookings during a network break | 6. [Consensus and leader election](consensus-and-leader-election.md) |
| Stop an old leader's delayed instructions taking effect | 7. [Fencing stale writers](fencing-stale-writers.md) |
| Split the workload without promising one instructor twice | 8. [Sharding and cross-shard transactions](cross-shard-transactions.md) |

## Hand the desk to the next shift

Draw a line through the service where a network connection could fail. On each side, name the evidence of a confirmed room, the work still owed for a deposit and the authority to issue the next pass. Let one old message cross the line after recovery. Does your answer change?

Take the ownership map and unresolved work into **Reliability and Production Engineering**. The next shift needs to detect trouble, decide which paths can stay open and verify a recovery while customers are still arriving.

[← Performance and Scalability](../performance/README.md) · [All six disciplines](../README.md) · [Reliability and Production Engineering →](../reliability/README.md)
