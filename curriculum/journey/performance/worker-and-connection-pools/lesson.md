# Worker and connection pools

You open the greenhouse dashboard to see how cold it got overnight. Three charts start loading. A second later the temperature panel says *Timed out*. You check the machine that draws the charts. Its processor is barely busy.

You press *Try again*. Should the panel follow the original job or put a fresh query at the end of the list?

## What a chart needs

Rewind to the refresh. Temperature, humidity and light arrive together, in that order. The greenhouse controller needs all three saved by second 5. The panel’s timeout changes nothing about that promise.

Two **workers** take jobs from the list. Each holds one chart until it’s saved, even while the database does all the work. Together they form a **worker pool**.

The dashboard and the overnight summary share a **connection pool** of three reusable database connections. An overnight summary has its own worker and holds one connection until second 4. It’s due at second 6.

Both chart workers start free. They ask for connections in chart order and keep their jobs while waiting. Each chart needs a connection for four seconds including cleanup. Saving a chart and releasing its worker take no extra time. Assume the database can run even four connected queries together at that speed.

The server log at second 1 shows the temperature query still running. It will save the chart under its job ID even if you leave. The panel can look up that ID for free.

**When could you see the temperature chart under each version of *Try again*?** If the panel follows a fresh job, give it a fourth line below the three original charts. Mark when each job can get a worker and a connection.

<details>
<summary>Interactive experience · Try again while the first query runs</summary>

Freeze the refresh at second 1. Match the panel’s job ID to the worker and connection still held on the server. Choose whether the panel follows the original ID or queues a second temperature job and waits for that ID. Keep the original three jobs in order on both paths.

Step to the first releases and then to the panel’s result. Show which chart each worker picks up, both temperature save times if applicable and the extra time spent holding a connection. Compare the two paths from the same timeout using the fixed durations above in the browser. Reset to second 1.

</details>

Temperature and humidity each have three seconds left to run. At second 4 their workers can pick up light and the extra query together. The original chart is ready at **4**, the fresh one at **8**. Starting again costs four seconds of connection time and makes you wait four seconds longer. I’d show *Still running* and fetch the original chart.

## Can we get light to the controller on time?

Rewind to zero with just the three original charts. **Would you borrow one worker, enable a fourth connection or save the money?** Mark when a worker takes light and when its query can begin. Which mark does each purchase move?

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

*Sources.* [Slack’s 2021 outage](../../../../research/investigations/capacity.md#a-decision-with-incomplete-information) involved threads waiting for network replies while CPU use fell. The greenhouse is a fictional example using [time held per resource](../../../../research/investigations/capacity.md#find-what-the-next-admission-spends) and [checked pool and webhook calculations](../../../../research/extensions/review/performance.md#independent-checks-and-resulting-edits).

[Performance and Scalability](../README.md) · [Full sequence · Backpressure and admission →](../backpressure-and-admission/lesson.md) · [Route map](../../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Short route · Partial failure and timeouts →](../../distributed/partial-failure-and-timeouts/lesson.md)
