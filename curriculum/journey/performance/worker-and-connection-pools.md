# Worker pools and connection pools · Why is a quiet machine keeping people waiting?

A customer gives up after one second. The processor is barely busy. The worker handling that request stays occupied for another three seconds. Another customer is still waiting for a worker.

A **worker pool** limits how many handlers can run at once. In this example a worker keeps its place while waiting for the database. A **connection pool** limits how many handlers can talk to the database at once. A handler can occupy one place in the first pool while waiting for another in the second.

## Account for the next four seconds

On a fictional shift, three confirmation requests arrive together at second zero. Two workers are free. The noon report has its own worker and holds one of the database's three connections until second 4. That leaves two for confirmations. Each confirmation needs a connection for exactly four seconds, including cleanup. Each worker returns as soon as its connection does. The database can serve all three connections independently. Ignore other costs.

The first customer's screen times out at second 1. The underlying request keeps running. The desk receives completed decisions through a separate channel. All three decisions are owed, each due at the desk by second 5. The report is due at second 6. The desk must be able to retrieve the first decision by its original identifier.

**You can borrow one worker or enable one more connection.** Either uses the whole temporary budget. An extra connection permits a fourth simultaneous database operation at the same speed. Predict which request starts earlier and how many decisions the desk receives on time. Then run the same choice with the report already finished before second zero.

## Follow request three

With two workers, requests one and two take both workers immediately. Request three waits outside. At second 4 the report and both decisions finish. Request three runs from 4 to 8. Adding a connection leaves it waiting for a worker until 4.

Borrow the worker instead. Request three now has a handler at zero. Both available connections are taken, so that handler waits until 4. The worker queue disappeared. The desk still receives the third decision at 8.

| Report at second zero | Available workers | Connections free for decisions at zero | Decision times | Timely decisions |
|---|---:|---:|---|---:|
| Running | 2 | 2 | 4, 4, 8 | 2 of 3 |
| Running | 3 | 2 | 4, 4, 8 | 2 of 3 |
| Running | 2 | 3 | 4, 4, 8 | 2 of 3 |
| Already done | 2 | 3 | 4, 4, 8 | 2 of 3 |
| Already done | 2 | 4 | 4, 4, 8 | 2 of 3 |
| Already done | 3 | 3 | 4, 4, 4 | 3 of 3 |

I'd decline either upgrade alone while the report runs. Borrowing **both** resources would work but exceeds the budget. Moving the report earlier would let the extra worker help on its own, provided the earlier report still covers the required bookings. Check its cutoff before moving it.

## Put a price on a wait

During the first four seconds, two workers held throughout use eight worker-seconds. A third handler waiting for a connection raises that to twelve for exactly the same two decisions. Dividing by four gives the average occupancy, two or three workers. Even a worker doing almost no computation can be unavailable for the entire four seconds.

For each request, record when it became due, took a worker, asked for a connection, acquired it, finished its database operation and returned each resource. Include partially observed holds up to the end of the measurement window. A timeout at second 1 releases the customer's screen. In this schedule it releases neither resource. A fresh submission could turn the original customer’s success into an apparent conflict with their own booking. Retrieve the decision under the original identifier, or keep it pending if it is still running.

## Try a different wait

A webhook service has twelve senders. A partner slows from 50 ms to 500 ms per call. Each sender holds one call until the partner finishes. Thirty new deliveries come due per second. How large does the queue get after ten seconds, starting empty?

Even with perfectly packed work, each sender can finish only twenty calls in ten seconds. At least 60 of 300 deliveries remain unfinished, counting calls in flight. At most twelve can be in flight, so at least 48 are still waiting to start. You can't infer the exact queue length without the arrival times and the number still running. Fifteen senders could cover the average at 500 ms each if the partner sustains that concurrency. If it accepts only twelve simultaneous calls, find out whether another sender would merely join its queue.

*Evidence.* [Slack's 2021 incident](../../../research/investigations/capacity.md#a-decision-with-incomplete-information) documents waiting threads alongside falling CPU use. The [resource accounting](../../../research/investigations/capacity.md#find-what-the-next-admission-spends) explains the calculation. Neither account supplies these desk or partner timings.

[Performance and Scalability](README.md) · [Full sequence · decide which work may start →](backpressure-and-admission.md) · [Month · day 11](../month.md#week-3--work-leaves-the-process) · [Day 12 →](../data/snapshots-and-cache-fills.md)
