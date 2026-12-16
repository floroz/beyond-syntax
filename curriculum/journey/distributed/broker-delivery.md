# Broker delivery and consumer offsets

An engineer submits a $20 receipt for lunch with a client. Finance approves the expense. Your monthly expense report needs to add $20 to a total that currently stands at zero.

Finance needs to keep approving expenses even when the reporting program is down. So the expense system puts each approval on an ordered list kept by a **message broker**. Your reporting program, the **consumer**, reads down the list like a reader with a bookmark. After a restart it opens the list at the bookmark and carries on.

The approval sits at position 41. The next entry is at 42. A position on the list is called an **offset**. The saved offset is 41, meaning *read this one next*. Reading moves the program's place in memory. It leaves the saved bookmark alone.

## Pick which write goes first

The program has just read the approval. It needs to do two things.

- Add $20 to the total.
- Save 42 as the next offset.

For now each write survives independently. There's one worker, nobody else moves the bookmark, and the broker keeps the entries available for another read.

**Cut the power between the two writes.** Let a replacement worker finish the report from the saved bookmark. Which ordering gets you $20?

| What survived | What the replacement does | Total |
|---|---|---:|
| The bookmark moved to 42. | Skips the expense. | $0 |
| The total went up by $20. | Reads 41 and adds $20 again. | $40 |

Moving the bookmark first gives **at most once** processing here. You can miss an entry. Moving it last lets you get **at least once** processing if retries continue and eventually succeed.

## What should survive a restart?

Store the next offset in the same database as the total. Make the two changes stick together or disappear together. In one transaction check that the offset is still 41, add $20 and advance to 42. If the check fails, discard the whole attempt. Always resume from this database.

A crash before the transaction commits leaves $0 and 41. A crash after it commits leaves $20 and 42. If you lose the answer to the commit itself, read the saved offset again. Either way, after recovery the report shows **$20 and 42**. That's an **exactly-once effect** for position 41 even when the program reads it twice.

Recovery now depends on the report database, and each update costs a transaction. If workers can overlap during a handover, give the new worker a fresh ownership number in the store and check it in the same transaction. Otherwise an old worker can keep writing.

**Now finance sends the lunch approval again at position 58.** Both transactions can pass their position checks. How would you count this receipt once and still allow another $20 lunch?

I'd keep one row per approved expense ID and sum those rows. Insert the row before advancing the bookmark. A repeat finds the same row, even if a crash separated the two writes. At 58 the worker can move on without adding another $20. Tomorrow's lunch gets its own ID and adds another $20. Investigate different details under the same ID. Keep the row for as long as a repeat can arrive.

## Optional · Two ways a bookmark can mislead

**A fast second worker.** Within one ordered list, called a partition, suppose the first task is still on 41 while another finishes 42. Saving 43 would skip the expense after a crash. Advance only past the uninterrupted stretch of completed work. Until 41 finishes, keep 41 as the restart point and make anything already written for 42 safe to repeat.

**A successful send.** Suppose the worker publishes an instruction for payroll on the same broker instead. Where does its promise end? A broker such as Kafka can save the output message and the workers' shared bookmark in one transaction. Even a successful commit gets you only as far as a published instruction. Payroll still has to act.

In Kafka this assumes durable records, a stable transactional producer identity across restarts and readers configured for `read_committed` so they skip aborted instructions. After an abort, restore the saved position before continuing. A lost commit reply needs recovery of that transaction's outcome.

## Optional · The refund experiment

The local experiment behind the lunch example added the value of a **$20 partial refund** called R7 to a report. The original charge was $100. It used the same offsets. Across 18 stopping points, an in-memory SQLite test rolled back unfinished work and completed recovery once. Separate commits allowed $0 or $40. Both orders inside a single transaction always recovered to $20.

Now leave the experiment. Imagine calling a payment provider while the transaction is open. The provider completes R7. Your worker dies and the database rolls back. **How much room is left on the charge for another refund?**

There's still $80. A second $20 could go through. Rolling back a database transaction can undo the local addition. It has no power over the provider's records. The same limit applies to a Kafka transaction.

Save a pending R7 and offset 42 together. Give R7 one key the provider can recognize on repeat requests, with the original account, charge, amount, details and earliest possible send time. Try three interruptions.

| Worker stops | Recovery |
|---|---|
| Before saving R7 | Read 41 again. |
| After saving R7, before sending | Find the pending job even though the bookmark is at 42. Send if still owed. |
| After the provider acts, before saving the answer | Check the provider's refund records for R7. Track an accepted refund through completion or failure. |

Repeat an unresolved request only while it's still authorized and the provider will recognize every copy. If the key may have expired, stop automatic sends and have finance reconcile the refunds by operation. Check the actual refunds against the amounts owed. A worker can report that it has caught up even in the $0 case.

---

*Sources.* The [SQLite experiment](../../../research/extensions/distributed.md#messaging-and-delivery) and [independent repeat](../../../research/extensions/review/distributed.md#independent-checks) simulated interruption by rollback. They exercised no power loss, live broker or payment service. The [Kafka and Stripe API v1 notes](../../../research/extensions/distributed.md#reading-notes) describe the separate contracts. The lunch report is an invented adaptation.

[Distributed Systems](README.md) · [Full sequence · Replication and read consistency →](replication-and-read-consistency.md)
