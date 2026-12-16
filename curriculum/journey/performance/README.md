# Performance and Scalability

At 11:59 the reservation desk needs two things from one database. Customers are waiting for decisions. The manager needs the occupancy report by noon. The report query just got faster in isolation. Can the desk now keep both promises?

A **receipt** means the desk owes a decision. It gives the customer no claim on the room. A **confirmation** grants exclusive use of a room from the start of the booking up to its end, excluding the end itself. An honest conflict decision can be timely. A quick receipt cannot count as a decision, and no response target excuses a double booking.

These six lessons use fictional shifts with different traffic and deadlines. Unless stated otherwise, requests concern distinct available rooms. Each report covers the same agreed snapshot across alternatives, so moving a query cannot change which bookings count. Carry the meaning of the answers from one shift to the next. Use the numbers given for each shift.

| When you need to… | Start here |
|---|---|
| Check a fast benchmark against the rush at the desk | 1. [Tail latency and throughput](tail-latency-and-throughput.md) |
| Explain a growing queue on a machine with spare CPU | 2. [Worker pools and connection pools](worker-and-connection-pools.md) |
| Protect confirmations without losing the noon report | 3. [Backpressure, rate limits and admission](backpressure-and-admission.md) |
| Choose between a larger database and more application instances | 4. [Vertical and horizontal scaling](vertical-and-horizontal-scaling.md) |
| Decide where to send the next request when job sizes are unknown | 5. [Load balancing](load-balancing.md) |
| Work out how long you can afford to wait | 6. [Capacity planning](capacity-planning.md) |

## What should the desk buy?

Bring a trace of when work came due, one wait you can shorten and the count of correct results delivered on time **for each group**. Include the longest wait you moved elsewhere. If the combined changes keep one writer viable through maintenance and a second attempt at expansion, say when you'll check again.

Suppose a separate copy can handle every report. A cancellation commits at 11:59 and the copy still shows the booking at noon. Would the desk accept that report? Could it use the same copy to promise the room to someone else? Those questions take us into Distributed Systems.

[← Data Systems](../data/README.md) · [All six disciplines](../README.md) · [Distributed Systems →](../distributed/README.md)
