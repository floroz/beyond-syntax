# Event loops, threads and processes

You save a stylesheet. The build monitor goes blank. When the page finally reloads, the monitor springs back to life.

Your development server does both jobs. It rebuilds the site and answers the browser's requests for progress reports. Today's build is waiting for a font to download. Why should that keep the server from telling you which build is running?

## Find room for the report

Both jobs run on one **thread**, which can execute one sequence of instructions at a time. An **event loop** on that thread picks a ready job and gives it a turn. A job keeps its turn until it finishes or hands control back.

Draw a line from 0 to 160 milliseconds. Mark three events on it.

- At 0 ms the build records *Build 37 started* in memory and requests the font.
- At 12 ms the browser asks for a report. Preparing it takes 40 ms of uninterrupted work.
- At 120 ms the sender supplies the font. The report must be ready **before** that happens.

One library waits inside the download call until the font arrives. The other gives the turn back immediately and arranges for the loop to resume the build when the font arrives. Assume switching jobs takes no time and the build has no work left after the download.

**Fit a 40 ms strip on the line for each library.** Where's the earliest you can put its left edge? Which library would you ship? Try starting the report at 80 ms. Does it still make the deadline?

<details>
<summary>Interactive experience · Fit a progress report into the download</summary>

Put the sender's clock above a single thread. At zero show the new history entry and let the reader choose a download call. At 12 ms offer the report strip. Let the reader place the strip or type a whole number from 0 to 120 in *Start at (ms)*. If it's too early, mark the first legal start and run the report then. A later choice leaves the thread idle once it's free. The sender's tick stays at 120 ms even if the report is still running.

Run this invented schedule locally in the browser. Label the thread by who has the turn, including time spent waiting inside a call. Replay from zero with the other library and keep the two finish marks for comparison.

</details>

The first call **blocks** the thread. Even if the CPU sits idle, the loop can't give the report a turn until 120 ms. The earliest finish is **160 ms**.

I'd use the second library. The build **suspends**, leaving the loop free to run the report from 12 to **52 ms**. Both jobs are in progress during those 40 ms. That's **concurrency**, and one thread is enough for it here. Wait until 80 ms to start and the report finishes exactly at 120 ms, too late for this deadline.

## Where did build 37 go?

Now you have to keep the blocking library. You can have a second thread ready in the same running copy of the server, or start a separate copy in advance. A running copy is a **process**. Threads in one process share its history. Here each process starts with an empty history and gets no updates from the others.

**Give the report a place to run and write down the reply you'd send.** Try each arrangement with the builder still on the original thread. Can you meet the deadline and name the build? Then try moving just the download.

<details>
<summary>Interactive experience · Look inside the worker’s build history</summary>

Start again with empty histories. Draw a box around each process and one history inside each box. Place the report or the blocking call on a ready worker. Switch the worker between a thread alongside the builder and a thread in its own process. At zero the builder always writes 37 in its own history before handing off any work.

Pause at the report's first instruction. Trace its lookup to the history it can read, then let the reader send the resulting reply. Show the reply beside the deadline. Use the same idealized browser clock, with no delay for dispatch or data transfer.

</details>

The second thread can answer *Build 37 started*. A separate process can be just as quick with *No builds yet*. Both answers describe the history the worker actually read.

I'd give just the blocking call to a worker thread. The loop can answer from its own history at 52 ms. Even if we later move the download into a separate process, the report still sees 37.

## What if the font is already here?

Replace the download with 120 ms of compression that never gives up its turn. Declaring the build function asynchronous wouldn't create a pause in that calculation. Which evidence would convince you to move the work?

Here are **recorded observations** from a CPython 3.9.6 experiment. A socket read stood in for the download. Arithmetic stood in for compression and report preparation. The first job set a marker in memory. A controller sent the report job about 12 ms in and recorded when it received the start and finish messages. Times include delivery delays and are rounded to whole milliseconds.

| Where the jobs ran | First job | Report start | Report finish | Saw the marker? |
|---|---|---:|---:|---|
| One loop | Blocking read | 121 ms | 161 ms | Yes |
| One loop | Suspended read | 13 ms | 53 ms | Yes |
| One loop | Calculation | 122 ms | 163 ms | Yes |
| Two threads | Calculation | 25 ms | 107 ms | Yes |
| Two processes | Calculation | 13 ms | 54 ms | No |

**Which calculation run saw the marker and finished the report before 120 ms?** Now the browser needs that answer before 80 ms. Can you point to a run that did it? Sketch where you'd put the history, the report and the compression for your next test.

<details>
<summary>Interactive experience · Audit the fastest reply</summary>

Plot the table's reported starts and finishes as individual points on a shared clock. Leave the space between them blank. Isolate the calculation rows and let the reader move the deadline from 120 to 80 ms and toggle the marker requirement independently. Attach each lookup result to its start point. Keep excluded rows legible even when no run qualifies.

Use the recorded numbers locally. Switching back to the read rows changes the work being compared. No browser timing or simulated CPU activity enters this plot.

</details>

Only the two-thread run met both requirements at 120 ms. It finished at **107 ms**. At 80 ms we're out of candidates. The separate process finished in just 54 ms with the wrong history.

For heavy compression and a spare core, I'd test a split the table doesn't cover. Keep the report and history in the server. Send just the build number, font bytes and options to a worker process for compression. Check that the build is still current when the result comes back. For small fonts, scheduling and copying could cost more than compression. Measure the actual library too. Some native compressors can run on separate threads at the same time even in this Python version.

## Optional · Two ways to misread a stopwatch

**The report finished first. Did it meet the deadline?** In a longer run on one loop, the controller sent the report job at about 11 ms and supplied the byte around 125 ms. The report needed 140 ms of computation. It finished at 152 ms, just ahead of the read. It had only about 114 ms to meet the deadline. The report itself kept the loop from resuming the read.

**The two threads made progress. Did they compute in parallel?** Parallelism means executing at the same time. This interpreter's global interpreter lock let only one thread at a time execute Python bytecode. The two calculations took about 162 ms together. The separate processes used at least 120 + 40 = 160 ms of CPU time in about 122 ms of elapsed time. At least about 38 ms of CPU work had to overlap, though the clocks can't tell us which instructions overlapped.

---

*Sources.* The build monitor is fictional. [Execution measurements](../../../../research/extensions/concurrency.md#execution-models) and [repeat runs](../../../../research/extensions/review/concurrency.md#checks) used ready workers on one machine. They exclude startup and large transfers and give no production timing guarantee.

[Concurrency and Execution](../README.md) · [Route map](../../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Full sequence and short route · Atomicity and locks →](../atomic-check-and-claim/lesson.md)
