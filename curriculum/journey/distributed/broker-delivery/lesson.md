# Broker delivery and consumer offsets

An engineer submits a $20 receipt for lunch with a client. Finance approves the expense. Your monthly expense report needs to add $20 to a total that currently stands at zero.

Finance needs to keep approving expenses even when the reporting program is down. So the expense system puts each approval on an ordered list kept by a **message broker**. Your reporting program, the **consumer**, reads down the list like a reader with a bookmark. After a restart it opens the list at the bookmark and carries on.

The approval sits at position 41. The next entry is at 42. A position on the list is called an **offset**. The saved offset is 41, meaning *read this one next*. Reading moves the program's place in memory. It leaves the saved bookmark alone.

## Where does the replacement start?

The worker has just read 41. Its finger is on 42, its saved bookmark is still at 41 and the report shows $0. Two changes remain. Add $20 to the report and save 42 as the next offset. For now each write survives independently. One worker runs at a time, and the broker keeps the entries available for another read.

**Choose which change to save first. Cut the power before the second.** Write down the surviving pair *(total, next read)*. Start a replacement there and stop just before processing 42. What will finance see? Reverse the order and compare.

<details>
<summary>Interactive experience · Pull the plug on the lunch report</summary>

Place a movable reading cursor above entries 41 and 42. Below them put the saved bookmark and report total. Choose *Save next read* or *Add lunch*, then interrupt. Remove the cursor, pin a copy of the surviving pair and start the replacement at the bookmark. Step until it reaches 42. Keep the recovered pair beside the original one when replaying the other order.

For a third run, enclose the check for 41, the addition and the advance in a single transaction. Lose the commit reply. Let the reader reopen the store under either possible outcome and recover from what they find. This browser model uses retained entries, one worker and eventual recovery. A restart simply discards unsaved work.

</details>

Bookmark first leaves **($0, 42)**. The replacement opens at 42 and never sees the lunch. That's **at most once** processing here. An entry can be missed.

Addition first leaves **(\$20, 41)**. The replacement reads 41, adds another \$20 and saves 42. Finance sees **\$40**. Delaying the bookmark update gives **at least once** processing if retries continue and eventually succeed. Now we have to make repeating the work safe.

## What should survive a restart?

I'd store the next offset in the report database. In one transaction check that the offset is still 41, add $20 and advance to 42. Both changes survive together or neither does. If the check fails, discard the whole attempt. Always resume from this database.

**Lose the database's reply just as the worker asks it to commit.** Which pairs could the replacement find? For each pair, decide whether to add the lunch.

With (\$0, 41), read the lunch again and do the work. With (\$20, 42), leave it alone. Both recover to **(\$20, 42)**. The program can read the approval twice while the report gets an **exactly-once effect** for position 41.

Every advance now costs a database transaction, and recovery depends on that database. If workers can overlap during a handover, give the new worker a fresh ownership number in the store and check it in the same transaction. Otherwise an old worker can keep writing.

## Which lunch did we count?

Finance sends approval L7 from position 41 again at 58. At 59 comes L8, another genuine $20 lunch. **Choose what identifies a lunch. How much will these entries contribute together with 41?** Ignore unrelated expenses between them.

Position checks let all three entries through for $60. Grouping by amount collapses tomorrow's lunch into today's for $20. I'd keep one row per approved expense ID and sum those rows. At 58 the worker finds L7 and moves on. L8 brings the total to $40.

Insert the row before advancing the bookmark. A repeat finds the same row even if a crash separated the two writes. Investigate different details under the same ID. Keep the row for as long as a repeat can arrive.

## Optional · Two ways a bookmark can mislead

### What if 59 finishes first?

Start with L7 on the report and the bookmark at 58. The worker now runs two tasks on the same ordered list, called a **partition**. The task handling 58 pauses before touching the report. The one handling 59 finishes. The report still keeps just one row per expense ID.

**Save 58 or 60 as the next read, then crash.** Draw the two report rows and fill in the ones that survive. Resume at the bookmark and finish the list. Now swap the order of the two approvals so that 58 carries L8 and 59 repeats L7. Does the same bookmark still work?

<details>
<summary>Interactive experience · Place the bookmark when 59 finishes first</summary>

Start with L7 from position 41 already counted and everything through 57 complete. Give 58 and 59 separate task rows. Pause 58 and finish 59. Let the reader place the bookmark before the gap or beyond both entries. On restart erase the tasks, leaving only the saved bookmark and report rows.

Step through the remaining entries. Trace each lunch on the report back to the position that added it. Mark any skipped entry even if the total looks right. Replay the same choice with the approvals swapped, then try the other bookmark. Use a fixed local list ending at 59 and show only the two lunches in the subtotal.

</details>

With L8 at 59, both lunches already appear on the report when the worker dies. Saving 60 skips a repeat of L7. The **\$40** total looks right. Swap the approvals and the same shortcut leaves the report at **\$20**. Nobody will go back for L8 at 58.

Keep the bookmark at 58 in both runs. Repeating 59 costs a lookup, and each lunch still counts once. The bookmark belongs at the first unfinished entry. Once both tasks finish, move it to 60.

### A successful send

Suppose the worker publishes an instruction for payroll on the same broker instead. Where does its promise end? A broker such as Kafka can save the output message and the workers' shared bookmark in one transaction. Even a successful commit gets you only as far as a published instruction. Payroll still has to act.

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

*Sources.* The [SQLite experiment](../../../../research/extensions/distributed.md#messaging-and-delivery) and [independent repeat](../../../../research/extensions/review/distributed.md#independent-checks) simulated interruption by rollback. They exercised no power loss, live broker or payment service. The [Kafka and Stripe API v1 notes](../../../../research/extensions/distributed.md#reading-notes) describe the separate contracts. The lunch report is an invented adaptation.

[Distributed Systems](../README.md) · [Full sequence · Replication and read consistency →](../replication-and-read-consistency/lesson.md)
