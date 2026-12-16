# Worker and connection pools

You open the greenhouse dashboard to see how cold it got overnight. Three charts start loading. A second later the temperature panel says *Timed out*. You check the machine that draws the charts. Its processor is barely busy.

There’s a button to try again. Before you press it, where’s the first query?

## What a chart needs

Refreshing the dashboard puts three jobs on a list at the same instant. Temperature comes first, then humidity, then light. The server saves each finished chart under its job ID. The greenhouse controller needs all three by second 5 even if you close the page. Only the temperature panel gives up at second 1. Its job keeps running.

Two **workers** take jobs from the list. Each worker handles one chart until it’s saved. Together they form a **worker pool**. Most of the time the worker is waiting for the database to read the sensor history.

There’s a second limit. The database offers three connections for queries to share, a **connection pool**. An overnight summary has its own worker and is using one connection until second 4. It’s due at second 6.

Each chart needs one connection for exactly four seconds, including cleanup. Workers ask for connections in chart order and keep their jobs while they wait. The database can run all connected queries together at that speed. Saving the chart and returning the worker take no extra time. Both chart workers are free at second 0.

**You can afford to borrow one worker or enable a fourth connection. Would either get the light chart saved by second 5?** The database could handle the extra connection at full speed.

## Follow the light chart

With the original setup, temperature and humidity take both workers and the two free connections. Light spends four seconds on the list. At second 4 all three database queries finish. Light runs from 4 to 8.

Enable the extra connection. For four seconds it sits idle. Who would use it? Both workers have a chart.

Borrow the worker instead. The list is empty almost immediately. The new worker has picked up the light chart and is now waiting for a connection. Light still finishes at **8**.

You could see the list empty and close the incident while the greenhouse controller was still missing its chart.

## Tonight the summary finishes early

Suppose the last sensor reading comes in early enough to finish the complete summary before you open the dashboard. Which offer would you take now?

| Summary at refresh | Workers for charts | Free connections | Temperature, humidity, light saved at | On time |
|---|---:|---:|---|---:|
| Running | 2 | 2 | 4, 4, 8 s | 2 of 3 |
| Running | 2 | 3 | 4, 4, 8 s | 2 of 3 |
| Running | 3 | 2 | 4, 4, 8 s | 2 of 3 |
| Finished | 2 | 3 | 4, 4, 8 s | 2 of 3 |
| Finished | 2 | 4 | 4, 4, 8 s | 2 of 3 |
| Finished | 3 | 3 | 4, 4, 4 s | 3 of 3 |

Now I’d borrow the worker. On a night when the summary has to overlap, we’d need **both** extras to hit the deadline with these queries. Starting the summary early enough to miss the coldest reading would spoil the result.

## What to look for in a trace

For the light chart, record when it arrived, when a worker took it, when that worker asked for a connection and when it got one. Keep going through query completion and the return of both resources. Those timestamps explain how the light chart took eight seconds in two different ways.

Count just the chart workers during the first four seconds, even while the processor is idle. Two workers held for four seconds cost **eight worker-seconds**. Borrowing a third to wait for a connection raises that to twelve. Divide by the four seconds observed and you get two workers occupied on average, or three. For jobs that run beyond the window, count the part of each hold inside it.

And the *Try again* button? At second 1 the temperature query still has three seconds to run. I’d have the button look up the original job ID and show *Still running* or the saved chart. Submitting a fresh query gives the database the same work twice.

## Optional · How many alerts are still waiting?

The greenhouse also sends readings to a partner by making a web request for each delivery. Twelve senders can each hold one call at a time. Calls used to take 50 ms. Now each takes exactly 500 ms. Start with all senders free and no backlog. Over ten seconds, 300 deliveries come due. None gets dropped.

**Can you tell how many haven’t even started at the end of ten seconds?**

Each sender can finish at most twenty calls. That leaves at least 60 unfinished, of which at most twelve can be in flight. **At least 48** are still waiting to start. To find the exact count, subtract the number of calls that actually started from 300, including starts still waiting for a reply.

At thirty deliveries per second, half a second each, you’d need fifteen senders just to cover the average. Find out how many simultaneous calls the partner can handle. If the partner only serves twelve at a time, three more senders might spend their time waiting at the other end.

---

*Sources.* [Slack’s 2021 outage](../../../research/investigations/capacity.md#a-decision-with-incomplete-information) involved threads waiting for network replies while CPU use fell. The greenhouse is a fictional example using [time held per resource](../../../research/investigations/capacity.md#find-what-the-next-admission-spends) and [checked pool and webhook calculations](../../../research/extensions/review/performance.md#independent-checks-and-resulting-edits).

[Performance and Scalability](README.md) · [Full sequence · Backpressure and admission →](backpressure-and-admission.md) · [Route map](../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Short route · Partial failure and timeouts →](../distributed/partial-failure-and-timeouts.md)
