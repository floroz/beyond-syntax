# Event loops, threads and processes · Can the desk answer while a request waits?

A handler puts a temporary hold on room R, then reads a floor plan over a network connection. A moment later the desk asks whether R is held. The status handler needs a little computation to prepare its answer. The desk wants the current answer before the sender supplies the plan.

For now the hold lives in one process, an instance of the running program with its own memory. No other store tracks it. The hold lasts through this exercise and disappears on restart. Only a separate approval can confirm a booking.

## Choose where the second handler runs

A **thread** executes a sequence of instructions. Threads in the same process can use the same list. An **event loop** here runs one handler at a time on a thread. When a handler gives up its turn to wait for input, the loop can run another ready handler. A blocking call keeps the thread occupied until it returns.

Pick a route for the desk query. Keep both handlers on one loop, add a second thread with access to the list, or send the query to a second process started with an empty list. You can change how the first handler reads. Predict **when the query can start and what it will say**. Then replace the read with an equally long calculation that never gives the loop a turn.

## What changed in a test?

In a controlled CPython 3.9.6 test, the first handler set a hold marker, then waited for one byte sent around 120 ms or did 120 ms of CPU work. The second was dispatched about 12 ms after the start and needed 40 ms of CPU work. Both handlers were ready before timing began. The controller timed the messages it received, so the numbers include delivery delays.

| Arrangement | What happened to the desk query? | Room R |
|---|---|---|
| One loop, blocking read | Started around 121 ms | Held |
| One loop, suspended read | Finished around 53 ms, during the wait | Held |
| One loop, uninterrupted calculation | Started around 122 ms | Held |
| Two threads sharing the list | Finished first with either kind of read and with the calculation | Held |
| Two separate processes with private lists | Could finish early, even during the calculation | Free |

I'd use a read that gives the loop a turn while it waits for input. Both requests are then in progress at once. That's **concurrency**. If the library offers only a blocking read, a worker thread can handle it while the loop serves the desk.

**Which finish line counts?** In a second run the query needed 140 ms of CPU work on that same loop. The sender supplied the byte around 125 ms. The query finished around 152 ms, just ahead of the first handler. It missed the desk's target and kept the loop from resuming the read. Even an immediate start would leave too little time for that much work on one thread.

**Parallelism** means actually executing work at the same time. In this CPython build the global interpreter lock let only one thread at a time execute Python bytecode. The two calculations took turns and together took about 162 ms. Native code can release that lock. The separate processes did 160 ms of CPU work in about 122 ms of elapsed time, so some work had to overlap. The desk process also consulted its own empty list.

## Now the floor plan needs rendering

The desk adds an expensive image conversion. What could you send to a worker process without giving it authority over holds?

Send the plan bytes and rendering options. Return the image with a request identifier. Keep the live decision with the process that owns the list. If the image must include availability, a copy can already be stale when rendering ends. Label the snapshot or consult the owner again before acting. For tiny plans, measure the copying and scheduling cost before adding a worker.

*Evidence.* The desk and rendering exercise are fictional. [Execution measurements](../../../research/extensions/concurrency.md#execution-models) describe the controlled workload. The times and thread behavior apply to that setup.

[Concurrency and Execution](README.md) · [Month · day 3](../month.md#week-1--what-did-the-caller-get) · [Next · Day 4 · two handlers see a free room →](atomic-check-and-claim.md)
