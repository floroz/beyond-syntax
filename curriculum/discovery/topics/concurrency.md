# Concurrency and Execution

**10% of editorial effort.** When two requests overlap, what can each still change, and who can make progress?

**Entry from Architecture and Design.** Follow one handler from request to reply and explain what a confirmation promises. Two customers now ask for the last free room at the same time. Keep this discipline second so the first race fits in one process. Assume its in-memory holds last only for the life of that process. A promise that survives restart already needs Data Systems.

## Topic progression

The reservation cases below are proposed examples. Coverage describes the evidence for each decision.

### Processes, threads and asynchronous work

Before protecting anything, locate the overlap. Can both handlers reach the same in-memory list of holds? A thread might block on a file read, an event loop might run the second handler while the first awaits I/O, and a separate process might have its own list. Decide which work can stay on the loop and which state a worker must receive explicitly.

**Gap.** [Occupied threads](../../../research/investigations/capacity.md#a-decision-with-incomplete-information) and [results crossing a process boundary](../../../research/review/interfaces.md#results-from-released-packages) establish separate effects. We need traces of the same handler under blocking and asynchronous I/O, then CPU work, recording when the second request runs and which state each worker sees.

### Interleavings, atomicity and locks

Once both handlers can run, let each see one place before either claims it. Even on one loop, a suspension between check and claim can let both succeed. Choose between giving one owner the entire decision and protecting it with a shared lock. Locking each read and write separately leaves the gap open.

**Partial.** [Conflicting bookings](../../../research/investigations/conflicts.md#firm-reservations-at-one-authoritative-database) establish the failure and compare database remedies. We need a local comparison that forces the pause, counts promises made and checks whether an unrelated reservation can proceed.

### Contention and deadlocks

Finer locks let unrelated work through. Now two transfers between sessions each hold one lock and need the other. Decide whether a slow holder can finish or the wait forms a cycle, then whether to impose a common acquisition order or keep one lock for transfers.

**Partial.** The [watchdog review](../../../research/review/observation.md#checks--keep-the-two-separate-repairs) leaves the lock owner unknown. We need a trace with confirmed owners and waits, a slow holder that eventually releases, and a repeat under consistent lock ordering.

### Memory ownership, borrowing and retention

Even a perfectly ordered handoff can leave the wrong bytes in a queued confirmation. Choose whether to consume a borrowed label immediately or copy it before the source reuses its storage. A tiny view can also keep an entire input alive.

**Supported.** [Cursor lifetimes](../../../research/investigations/lifetime.md#a-cursor-makes-the-loan-explicit) and [retained arrays](../../../research/investigations/lifetime.md#correct-values-can-retain-too-much) support the choice. To claim a memory saving in practice, measure which backing allocations would otherwise become collectible.

### Timeouts, cancellation and cleanup

Now let the caller leave early. In a file import, a timed-out read can still write into a buffer rented to the next caller. Decide whether to wait or transfer cleanup to a continuing reader. Before resuming, account for any partial record as well as the writer’s last access.

**Supported.** The [lifetime review](../../../research/review/interfaces.md#lifetime) separates safe reuse from stream position. A shutdown deadline would require evidence of actual cancellation and release times through teardown.

## Exit to Data Systems

An engineer can explain which local decision must be atomic, who can unblock each waiter and when storage can be reused. Start a second process with its own list and lock. Both can now grant the last place. **Where can every writer enforce the limit before confirming?** That opens [transactions and constraints](../../../research/knowledge/authority.md#both-requests-can-be-legitimate). Leave pool sizing to Performance and the [outcome of a remote operation](../../../research/knowledge/commitment.md#after-the-reply-disappears) to Distributed Systems.

**First evidence priority.** Follow the same two requests across the event loop, worker threads and separate processes. The change in what can overlap and what stays shared underpins every later choice. Defer scheduler internals, lock-free algorithms and garbage collector tuning.

[← Software Architecture and Design](architecture.md) · [All six disciplines](README.md) · [Data Systems →](data.md)
