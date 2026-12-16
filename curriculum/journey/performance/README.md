# Performance and Scalability

“It got faster” might mean a single task finishes sooner, more tasks finish each second or fewer people wait too long. Which improvement would justify a change to your system?

Begin with arrivals and completions. Follow a job through its waits before considering how to admit work, add capacity, route traffic or plan for growth.

| Lesson | Question |
|---|---|
| 1. [Tail latency and throughput](tail-latency-and-throughput.md) | Which slow requests does a benchmark capture? |
| 2. [Worker and connection pools](worker-and-connection-pools.md) | Which resource is a queued job waiting for? |
| 3. [Backpressure and admission](backpressure-and-admission.md) | Who should wait when work arrives faster than it can finish? |
| 4. [Vertical and horizontal scaling](vertical-and-horizontal-scaling.md) | When would a larger machine help more than additional machines? |
| 5. [Load balancing](load-balancing.md) | What can a routing policy change about completion times? |
| 6. [Capacity planning](capacity-planning.md) | How far ahead of demand do you need to act? |

[← Data Systems](../data/README.md) · [Full sequence](../README.md) · [Distributed Systems →](../distributed/README.md)
