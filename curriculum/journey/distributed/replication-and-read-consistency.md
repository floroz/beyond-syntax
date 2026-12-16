# Replication and read consistency

Your directory of illustrators gets thousands of profile views for every edit. At peak times, illustrators wait to save their work while the database serves all those visitors. You give visitors a second copy of the directory to read from. The original still takes every edit and sends the changes across.

You try the new setup on your own profile. You change “Based in Leeds” to “Based in York.” The page says *Saved*. You refresh.

“Based in Leeds.”

## Where did the edit go?

A fresh query on the original database, the **primary**, shows “York.” Your refresh went to the second copy, the **replica**. It already has a record of your edit on disk. It's still working through the changes ahead of yours.

**Suppose the site had waited for the replica to confirm the record was on disk before showing *Saved*. What city could you see on refresh?**

| You | Primary | Replica |
|---|---|---|
| Save “York” | Commits “York” | Still shows “Leeds” |
| See *Saved* | Has heard back from the replica | Edit on disk, still shows “Leeds” |
| Refresh | Shows “York” | Answers “Leeds” |
| Refresh again after the replica catches up | Shows “York” | Answers “York” |

At the first refresh, the replica has a durable record of the instruction to change the city. It still needs to **apply** that instruction to the profile that queries read. Applying the records in order is called **replay**. The delay between a change on the primary and its appearance on the copy is one form of **replication lag**.

With **asynchronous replication**, the primary can tell you *Saved* without waiting for the replica. You could instead wait until the replica confirms it has applied the edit. A fresh query there would then see “York.” But every save now depends on that replica, even if the illustrator never refreshes. If it stops answering, saves can stall.

## Who needs to wait?

Ordinary visitors can live with a slightly older bio. As the editor, you want to see at least the change you just saved. If a coauthor has since corrected “York” to “Near York,” seeing that replacement is fine too. This promise is called **read-your-writes**.

**Would you make every illustrator wait longer to save, or change where the site sends the next refresh?**

If edits are rare and the primary has room, I'd send the editor's refresh straight to the primary for a fresh read and let the replica handle visitors. Only the person who just saved needs special treatment. A visitor can still see “Leeds” for a little while.

Suppose the site sends editors back to the replica after one second. On a busy day the replica takes three seconds to apply your edit. Refresh after two seconds and you're back in Leeds. A timer only works if you can put a reliable upper bound on the delay.

## How can the copy prove it's ready?

Imagine numbering each change in the order the primary saved it. Your edit ends at position **820** in that list, the **log**. A replica that has applied everything through 820 on that same history qualifies. One at 818 needs more time.

How would a refresh from your phone know about an edit you made on your laptop? In this example the service saves 820 as the minimum for your account before showing *Saved*. It keeps the highest such number in a separate store that always returns the latest minimum to every device. That extra lookup is part of the cost.

Wait for replay **before** the query takes its snapshot, the view of the data it will read. A snapshot taken at 818 can keep showing “Leeds” even if replay catches up while the query runs.

## Which reads can you move?

You've added a second replica. Here are the readings 20 ms after the save. All deadlines run from **now**. Each query starts with a fresh snapshot, skips any previously saved answers and takes 10 ms. Assume you already know the minimum and ignore routing time.

| Database | Saved to disk through | Applied through | Capacity and replay |
|---|---:|---:|---|
| Primary | 820 | 820 | 12 extra queries can start together now, then no more this second |
| East | 820 | 818 | Applies 820 in 35 ms, plenty of room |
| West | 819 | 819 | Next update unknown |

Two requests for the editor's profile arrive together. Both need at least 820. One has 60 ms to finish and the other has 25 ms. A directory report can use data up to a minute old, and a separate measurement puts East's view half a second behind.

**Where would you send each request to leave as much room as possible on the primary?** Predict when each answer will arrive.

The report can start on East immediately and finish in 10 ms. The age measurement makes that choice possible. Two positions in a log could span a fraction of a second or an entire afternoon.

The editor's first request can wait for East and finish in **35 + 10 = 45 ms**. The shorter request has only **25 − 10 = 15 ms** to wait. I'd send it straight to the primary and finish in 10 ms. West is closer in the log, but we have no evidence it will be ready in time.

## Optional · What if 20 short requests arrive together?

Start again with all 12 extra reads available on the primary. Each of the 20 requests has the same minimum of 820 and needs its own query. How many answers can you promise in 25 ms?

Only **12**. Give West up to 15 ms to catch up for the other eight. If it can't start those reads by then, report that the updated profile is temporarily unavailable. Showing “Leeds” would break the promise.

Now suppose West can apply through 820 and start eight queries together by 15 ms. All 20 fit. Move those eight starts to 16 ms and they finish at 26 ms. If most reads need this guarantee and the primary routinely runs out of room, consider making saves wait for replay on selected replicas. You'd still have to route refreshes to those copies or check the others.

## Optional · Where the position check falls short

**This time you only have a screenshot of “Leeds.”** A minute later, every copy shows “York.” Can you blame a replica? Even the primary could have used a transaction with a snapshot from before the save. Or a slow request could have fetched “Leeds” before the edit, then put it back into a cache of saved answers after the old entry was cleared. Record the returned version, cache path, answering database and replay position when the snapshot was taken. Bypass cached answers whose freshness you can't establish.

**West takes over as primary.** Suppose it never received 820 and has since reached 821 with different changes. The number passes the test while your edit is missing. Verify that West's history includes your save before comparing positions.

**An illustrator withdraws an assistant's access at 821.** The assistant's last save was 820. A copy at 820 still grants access. A new permission check begun after the withdrawal must include the illustrator's decision too. If access must still hold when a private file is released, the service must also prevent a withdrawal from slipping between the check and the release.

---

*Sources.* [PostgreSQL replay and snapshots, Meta's cache example and Doug Terry on read-your-writes](../../../research/investigations/comparison/replica.md#evidence-checked-after-the-independent-returns) · [Limits of a minimum position](../../../research/knowledge/freshness.md#when-a-newer-number-is-insufficient) · [Timing calculation](../../../research/extensions/review/distributed.md#independent-checks). The directory, timings and capacities are illustrative.

[Distributed Systems](README.md) · [Full sequence · Consensus and leader election →](consensus-and-leader-election.md) · [Route map](../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Short route · Service levels and monitoring →](../reliability/service-levels.md)
