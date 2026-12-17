# Concurrency and Execution · Transfer review

These are proposed checks for a conversation with an engineer. The worked answers are editorial judgments under the stated assumptions. They do not report learner outcomes.

The introduction’s gallery makes two independent decisions visible. Yielding lets the next tap run. Checking the request number keeps a late result off screen. The new album example asks when discarding such a result would lose an intended edit.

## [Event loops, threads and processes](../journey/concurrency/execution-models/lesson.mdx)

Keep the two downloads in step. Contrast two asynchronous wrappers in code. The original slider asked for a deadline calculation. Now a reader places work on the loop or a worker and sees both timelines.

**Transfer check.** An image preview freezes a typing indicator. Would an asynchronous wrapper help? Identify any decoding that runs before the first suspension. Compare that delay with copying the image to a worker and check how late previews are discarded.

## [Atomicity and locks](../journey/concurrency/atomic-check-and-claim/lesson.mdx)

Treat each permission as an externally visible promise. Keep the two grants and the lock choices. A single shared byte exposes the wrong lock key, while the photo shows the cost of a broad lock.

**Transfer check.** Two checkout workers apply a one-use coupon to different carts. Where must their decisions compete? Check both paths at the coupon, including processes with separate memory. Decide if holding a lock during a payment call is worth blocking the next attempt.

## [Contention and deadlock](../journey/concurrency/contention-and-deadlock/lesson.mdx)

Name the wait-for graph before tracing its arrows. Keep the pause and three lock policies. Move prevention next to the diagnosis so a learner can check the third kiosk as well as the balances.

**Transfer check.** A worker holds the pool’s only connection while waiting for a child task that also needs a connection. Trace the dependency back to the worker. Would ordering row locks help? Look for a way to release the connection or avoid the nested request, and which state must then be checked again.

## [Borrowed memory and retention](../journey/concurrency/borrowed-memory/lesson.mdx)

Contrast two similar constructors. The scanner arrows show aliasing and the copy controls show exactly when the original data disappears. Keep the retention calculation separate from corruption.

**Transfer check.** A parser returns a small slice of a request body to a logger. Which values must survive the next request? Compare a reused body with an immutable body kept alive by the logger. Check the logged pairs after reuse and which allocations the queue can still reach.

## [Cancellation and cleanup](../journey/concurrency/cancellation-and-cleanup/lesson.mdx)

Keep the late write and independent return and cancellation controls. A fixed successful read despite a stop request exposes the missing guarantee. Show the real operation inside the reader’s cleanup block and shorten the sizing arithmetic.

**Transfer check.** A client disconnects during a database query. Can a connection go back to the pool immediately? Find the driver event proving the command has ended and the connection is reusable. Identify who waits for it, who sees failures and what happens as those waits consume the pool.
