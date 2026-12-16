# Event loops, threads and processes

You save a stylesheet. The little build monitor in your browser goes blank. When the page finally reloads, the monitor springs back to life.

Your development server rebuilds the site and answers the browser's requests for progress reports. The build is waiting for a font to download. Why should that keep the server from answering a question about the build?

## Fit the report into the wait

Both jobs run on one **thread**, which can execute one sequence of instructions at a time. An **event loop** on that thread picks a job that's ready to run and gives it a turn. A job keeps its turn until it finishes or hands control back.

Try this invented schedule. Ignore the time it takes to switch jobs.

- At 0 ms the build records “Build 37 started” in memory and asks for the font. The sender will supply the font at 120 ms.
- At 12 ms the browser asks for the report. The server needs 40 ms of computation to prepare it. We want the report ready **before the sender supplies the font**.

One download library waits inside the call until the font arrives. The other arranges for the loop to resume the build when the font arrives and gives up its turn immediately.

**When can the server start the report with each library? When can it finish?**

The first call **blocks** the thread. Even if the computer has almost nothing to do, the loop can't pick up the report until at least 120 ms. That puts the earliest finish at 160 ms.

With the second library the build suspends. The report can run from 12 to 52 ms. The two jobs are in progress together, a property called **concurrency**. One thread is enough here. I'd use this library.

## Who can see the build history?

Suppose you're stuck with the blocking library. Try handling reports on a second thread, then in a second copy of the server. In each test, start with an empty history. The builder finishes recording 37 before the report request arrives. Nobody changes the entry during the download.

A running copy of the program is a **process**. Threads in one process can consult the same build history. In this setup each new process gets private memory and no updates from the others.

**Which arrangement can deliver 37 while the builder waits?**

A second thread in the builder's process can read the shared entry. A second process can answer just as promptly with “No builds yet.” I'd keep the history and the browser requests together and send the blocking download to a worker thread.

## What if the font is already here?

Now the build spends 120 ms compressing the font without giving up its turn. The loop is stuck again. Declaring the build function asynchronous won't create a pause in that calculation.

In a CPython 3.9.6 experiment, reading one byte from a socket stood in for the download. Arithmetic stood in for compression and report preparation. The first job set a marker in memory to stand in for the history entry. A controller sent the second job about 12 ms in and timed the messages it received. These observations include delivery delays.

**Give the report a deadline of 120 ms from the start of compression. Which setup delivered the right history on time in the calculation runs?**

| Where the jobs ran | First job | Second job started | Second job finished | Saw the marker? |
|---|---|---:|---:|---|
| One loop | Blocking read | 121 ms | 161 ms | Yes |
| One loop | Suspended read | 13 ms | 53 ms | Yes |
| One loop | Calculation | 122 ms | 163 ms | Yes |
| Two threads | Calculation | 25 ms | 107 ms | Yes |
| Two processes | Calculation | 13 ms | 54 ms | No |

Only the two-thread setup passed both tests. The loop saw the marker too late. The separate process finished in just 54 ms but missed the marker entirely.

The same difference in visibility showed up when the first job waited for a byte. With either kind of read, the second thread and the second process both finished before the sender supplied the byte. Only the thread saw the marker.

For heavy compression I'd try a different split if there's a spare core. Keep the report and history in the server. Send just the build number, font bytes and options to a worker process for compression. When the result comes back, the server can check whether that build is still current. For a small font, copying the data and scheduling the work could cost more than compression. Measure the actual compressor too. Some native libraries can run on separate threads at the same time even in this Python version.

## Optional · Two ways to misread a stopwatch

**The second job finished first. Did it meet the deadline?** In a longer run on one loop, the controller sent the report job at about 11 ms and supplied the byte around 125 ms. The report needed 140 ms of computation. It finished at 152 ms, just ahead of the read. It had only about 114 ms to meet the deadline. The report itself kept the loop from resuming the read.

**The two threads made progress. Did they compute in parallel?** Parallelism means executing at the same time. This interpreter's global interpreter lock let only one thread at a time execute Python bytecode. The two calculations took about 162 ms together. The separate processes used at least 120 + 40 = 160 ms of CPU time in about 122 ms of elapsed time. At least about 38 ms of CPU work had to overlap, though the clocks can't tell us which instructions overlapped.

---

*Sources.* The build monitor is fictional. [Execution measurements](../../../research/extensions/concurrency.md#execution-models) and [repeat runs](../../../research/extensions/review/concurrency.md#checks) used ready workers on one machine. They exclude startup and large transfers and give no production timing guarantee.

[Concurrency and Execution](README.md) · [Route map](../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Full sequence and short route · Atomicity and locks →](atomic-check-and-claim.md)
