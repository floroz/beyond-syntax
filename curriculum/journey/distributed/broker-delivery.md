# Broker delivery guarantees · Why did one refund become two?

A message broker keeps an ordered list of work. One worker reads partition P, a single such list. Each record has a numbered position called an **offset**. On restart the worker begins at its saved *next* offset. Reading a record leaves it available for another read. Assume the record survives recovery, automatic progress saves are off and only one worker can write results for P at a time.

Here 42 follows 41. The saved position is 41. The record there asks for refund R7 of $20 against a $100 deposit. First consider an internal report that adds the value of each approved refund to a running total, initially zero.

**Predict the report after a crash.** The worker must add $20 and save 42 as the next offset. Each write survives a restart. Choose an order, cut the power between the two writes and let the restarted worker finish. Can you get $20 every time?

## What the two orders buy

| Last durable change before the crash | Where the worker resumes | Total after recovery |
|---|---|---:|
| Save 42 first | Past R7 | $0 |
| Add $20 first | Back at R7, so it adds $20 again | $40 |

Saving progress first lets this worker apply the addition **at most once** per position. It can skip work. Saving after the effect allows **at least once** processing if retries continue and eventually succeed. A delivery count alone gives no guarantee about the total.

For this report, keep the next offset in the report database. Check that the saved position is still 41, add $20 and advance to 42 in one transaction. If the commit reply goes missing, reread the saved position before trying again. On restart resume there. A crash before commit leaves $0 and 41. A crash after leaves $20 and 42. Finish either run and you get **$20 and 42**. That is an **exactly-once effect** for this position even if the worker read twice. It costs a transaction and ties recovery to the availability of the report store.

**Finish 42 before 41.** Now let the worker process a batch concurrently. Suppose its second task finishes record 42 while R7 is still waiting. Saving 43 would skip R7 on restart. Keep the position at 41 until that gap closes. Any later work already saved must tolerate replay.

A different design inserts a row keyed by R7, then saves progress separately. The report sums unique refund rows. Repeating R7 finds the same row. This also handles a producer publishing R7 again at position 58, which the first design alone would count twice. A second real $20 refund R8 must still count.

## Move the money

Some brokers can commit an output message and a consumer position together. In Kafka, a worker can publish “refund R7” in the same transaction that saves 42. A reader configured to see only committed records skips aborted instructions. The instruction still needs someone to carry it out.

Now replace the addition with a call to a payment provider. Suppose the worker starts a database transaction, sends the refund and dies before commit. The provider has already completed the $20 refund. What does the local rollback undo?

Only local changes. Another $20 could still fit against the original $100. A broker transaction covering its own records cannot roll back that first payment either.

Save a pending R7 and next offset 42 together. A dispatcher uses R7's saved provider key across restarts. If the refund is still owed and the provider guarantees it will recognize every copy, repeating the same request can recover the original answer. If protection has lapsed, stop sending and reconcile the original operation. A pending R7 is the desk's outstanding duty to resolve the payment. It is unsafe to mark it paid merely because the worker reached 42.

**Check the repair.** Crash before saving the intent, after saving it, and after the provider acts but before local completion. In order, expect a reread, a recoverable pending job and a pending job whose remote result needs checking. Compare the provider's actual refunds by operation with the local report. A clean queue alone passes even the $0 failure.

*Evidence.* The [local SQLite check](../../../research/extensions/distributed.md#messaging-and-delivery) used invented positions and amounts. Rolling back unfinished work reproduced both errors. Each single-transaction run recovered to $20. The check simulated interruptions without running a live broker or payment service. [Provider-specific retry limits](../../../research/extensions/distributed.md#when-the-output-is-a-refund) constrain the separate payment step.

[Distributed Systems](README.md) · [Next, why does a saved change look missing? →](replication-and-read-consistency.md)
