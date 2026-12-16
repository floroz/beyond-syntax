# Performance and Scalability

**15% of editorial effort · After Data Systems, before Distributed Systems**

**Entry.** A small reservation service already prevents double bookings. The reader can trace a confirmation through a worker and a transaction. Now confirmations must finish promptly while a morning report competes for the same database and must be ready by noon. Which change lets more correct work finish on time?

Data Systems explains how to speed up a query. Here we can tell whether that helps during the rush. Several application instances can share one authoritative database, so comparing their capacity can precede distributed consistency.

## Topic progression

### Tail latency and throughput

Measure from when work comes due. Track the 99th percentile of latency, timely completions per second, refusals and unfinished work separately for each class. A client waiting for replies can hide a burst.

**Supported.** [Changing the arrival schedule reverses the choice](../../../research/review/observation.md#measurement--keep-the-warning-condition-the-rollout). Use a real trace to distinguish independent arrivals from follow-ups that require a reply.

### Queues, worker pools and connection pools

Once the misses are visible, locate the wait. Low CPU can coexist with every worker occupied. Extra workers can clear a worker shortage or just move the queue to the connection pool.

**Supported.** [The same extra worker helps or fails](../../../research/investigations/capacity.md#the-marginal-job-worked-through) as downstream capacity changes. Choosing pool sizes needs measured hold times through release, including abandoned calls.

### Backpressure, rate limiting and admission

When the queue keeps growing, delay report production, cap starts or limit concurrent reports. Slower calls can exhaust slots at an unchanged arrival rate. Check that deferred reports eventually finish.

**Partial.** [Admission schedules](../../../research/review/capacity.md#one-more-feasible-trade) and [operating accounts](../../../research/investigations/capacity.md#what-the-rivals-cost-in-practice) show displacement. Compare producers that slow down with ones that retry under the same burst. Track the oldest wait upstream.

### Vertical and horizontal scaling

If rescheduling and cheaper queries together still leave misses, compare a larger database host with more application instances. Which adds capacity where work is waiting?

**Partial.** [Single-writer alternatives](../../../research/investigations/placement.md#hold-the-promise-fixed) lack a matched comparison. Replay the peak at comparable cost and durability, including the combined connection demand of all instances.

### Load balancing

More instances can leave a queue on one and idle workers on another. Decide whether changing routing can help before buying more capacity.

**Gap.** Job costs here are unknown at dispatch. [Assignment evidence](../../../research/investigations/capacity.md#what-the-rivals-cost-in-practice) assumes known work. Compare round robin with routing to the fewest active requests as one instance slows, then as the shared database saturates. Measure timely results by class.

### Capacity planning

Use the peak that still meets both promises during maintenance. Compare time to the first limit under plausible growth with time to prepare, rehearse and retry a change. Decide when deferral stops being safe.

**Supported.** [Reviewed forecasts](../../../research/review/placement.md#independent-recomputation) establish the calculation. A real decision needs measured maintenance and restore times and a forecast that includes sudden launches.

**Research priority.** Compare load balancing policies first. The same queue can call for better routing or relief at a database every route shares.

## Exit to Distributed Systems

Defend keeping one writer or show which peak it still cannot carry after the affordable changes are tested together. The same reasoning applies to [webhook delivery](../../../research/knowledge/capacity.md#a-shrinking-queue-may-already-be-too-late). Extra senders buy little at a saturated recipient, and a shrinking queue can hide expirations.

Leave replica freshness, shard ownership and cross-writer agreement to Distributed Systems. If moving reports to a copy would buy enough capacity, the next question is how far behind that copy may be. Defer migration and recovery procedures to Reliability and Production Engineering.

[← Data Systems](data.md) · [All six disciplines](README.md) · [Distributed Systems →](distributed.md)
