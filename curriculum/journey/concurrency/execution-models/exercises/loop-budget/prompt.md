# Where should the competing job run?

The reader has seen a suspending download and knows the browser asks at 12 ms. Compare running an independent CPU job on the event loop with sending it to a ready worker on a spare core. Assume an illustrative fixed 20 ms of synchronous dispatch for a nonempty job and no result handling, no other contention, instant delivery and no switching time. The report gets the next turn even in a tie.

Start on the loop with 80 ms of work. Put the loop and worker on aligned 0–160 ms tracks. Use golden hatching for the other job, slate for dispatch, paper for idle time, and an indigo 40 ms block for the report. Mark the supplier’s 120 ms deadline across both strips. Offer placement buttons and a native keyboard slider from 0 to 120 ms with 12, 80 and 90 ms shortcuts. Keep the job duration through placement changes. Announce both finishes, the wait for a turn, the deadline consequence and the cost or saving of using a worker. Show settled states immediately on narrow phones and with motion reduced.

On the loop, work of 0, 79, 80 and 90 ms puts the report finish at 52, 119, 120 and 130 ms. A tie misses. At 90 the build waits for the report even though the supplier sent the font first. Offload 80 ms and the report finishes at 60 while the worker runs to 100. At 12 ms offloading delays the report by 8 ms. At zero there is no dispatch.
