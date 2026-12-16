# Worker and connection pools

You open the greenhouse dashboard to see how cold it got overnight. Three charts start loading. A second later the temperature panel says *Timed out*. You check the machine that draws the charts. Its processor is barely busy.

Before you ask the database to start another copy, **use *Try again* to look up the original job.** What would you need to see to justify a second query?

<details>
<summary>Interactive experience · Look behind the timed-out panel</summary>

Freeze a fictional refresh at second 1. Put the temperature job ID on the panel and on a separate server timeline. *Try again* looks up that ID in the browser’s saved event list. Open the matching row, mark where the panel stopped waiting and let the reader step to the connection release at second 4. Show the saved result under the same ID. Rewind to the timeout without submitting a second query.

</details>

At second 1 the temperature query still has three seconds to run. The server saves the chart under its original job ID even if you leave. I’d show *Still running* and let the panel fetch the saved chart when it’s ready. A fresh query would compete with two other charts for a scarce resource.

## What a chart needs

Rewind to the refresh. Temperature, humidity and light arrive together, in that order. The greenhouse controller needs all three saved by second 5. The panel’s timeout changes nothing about that promise.

Two **workers** take jobs from the list. Each holds one chart until it’s saved, even while the database does all the work. Together they form a **worker pool**.

The dashboard and the overnight summary share a **connection pool** of three reusable database connections. An overnight summary has its own worker and holds one connection until second 4. It’s due at second 6.

Both chart workers start free. They ask for connections in chart order and keep their jobs while waiting. Each chart needs a connection for four seconds including cleanup. Saving a chart and releasing its worker take no extra time. Assume the database can run even four connected queries together at that speed.

**Borrow one worker or enable a fourth connection. When will the controller have the light chart?** Draw one line for each chart. Mark when a worker takes it and when the query can begin. Which mark does your purchase move?

<details>
<summary>Interactive experience · Follow light from the waiting list to the database</summary>

Start at refresh with the three charts in order, two empty worker places and the summary occupying one of three connections. Put a deadline at second 5. Place the original run above the reader’s choice on the same clock. Step through *Pickup*, *First releases* and *Last save*. On each chart row, draw a bracket from pickup to save with a second bracket inside it for the connection hold. Show empty places as well as waiting jobs.

Selecting light links its list entry to both brackets. Show its pickup, query start and save times in both runs. Count occupied chart worker time inside seconds 0–4, including any gap between the brackets. Let the reader swap purchases, then move the complete summary before refresh and compare again.

Replay these invented, fixed durations locally in the browser, releasing resources before assigning waiting work at each instant. Each change starts with a fresh list. Keep a table of times for each step, with controls to go back or reset.

</details>

## The list is empty. Where’s light?

With two workers the first four seconds belong to temperature and humidity. Light waits on the list. Give the database an extra connection and it sits idle for those four seconds. Nobody is free to ask for it.

Borrow a worker instead and the list empties at zero. Follow that worker to its connection request. Temperature, humidity and the summary have taken all three. Light waits there until second 4, then runs to **8**. Under every arrangement the controller still lacks a chart at second 5.

| While the summary runs | Light picked up | Connection held for light | Chart worker time in seconds 0–4 |
|---|---:|---:|---:|
| Original | 4 s | 4–8 s | 8 worker-seconds |
| Extra connection | 4 s | 4–8 s | 8 worker-seconds |
| Extra worker | 0 s | 4–8 s | 12 worker-seconds |

Two workers held for four seconds cost **eight worker-seconds**. The third spends four more seconds waiting, even if the processor is idle. Divide the total by the four seconds observed and you get two workers occupied on average, or three. For a job that crosses the edge of the window, count only the part inside it.

In a trace, link arrival, pickup, connection request, acquisition, query completion and both releases by job ID. Here the empty list reflects a faster pickup. The gap between requesting and getting the connection tells you where the wait went.

## Tonight the summary finishes early

The final sensor reading arrives early enough to finish the complete summary before refresh. Try each purchase again. Who can use the third free connection at zero?

With two workers, light still has to wait for one of them until second 4. With three, each chart gets a worker and a connection immediately. All three are saved at **4**. Now I’d borrow the worker.

On a night when the summary has to overlap, these queries would need both extras. Starting the summary before the last reading might free a connection in time, but the coldest reading could be the one we left out.

## Optional · How many alerts are still waiting?

The greenhouse also sends readings to a partner by making a web request for each delivery. Twelve senders can each hold one call at a time. Calls used to take 50 ms. Now each takes exactly 500 ms. Start with all senders free and no backlog. Over ten seconds, 300 deliveries come due. None gets dropped.

**Can you tell how many haven’t even started at the end of ten seconds?**

Each sender can finish at most twenty calls. That leaves at least 60 unfinished, of which at most twelve can be in flight. **At least 48** are still waiting to start. To find the exact count, subtract the number of calls that actually started from 300, including starts still waiting for a reply.

At thirty deliveries per second, half a second each, you’d need fifteen senders just to cover the average. Find out how many simultaneous calls the partner can handle. If the partner only serves twelve at a time, three more senders might spend their time waiting at the other end.

---

*Sources.* [Slack’s 2021 outage](../../../research/investigations/capacity.md#a-decision-with-incomplete-information) involved threads waiting for network replies while CPU use fell. The greenhouse is a fictional example using [time held per resource](../../../research/investigations/capacity.md#find-what-the-next-admission-spends) and [checked pool and webhook calculations](../../../research/extensions/review/performance.md#independent-checks-and-resulting-edits).

[Performance and Scalability](README.md) · [Full sequence · Backpressure and admission →](backpressure-and-admission.md) · [Route map](../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Short route · Partial failure and timeouts →](../distributed/partial-failure-and-timeouts.md)
