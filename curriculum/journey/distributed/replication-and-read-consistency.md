# Replication and read consistency

Your directory of illustrators gets thousands of profile views for every edit. At peak times, illustrators wait to save their work while the database serves all those visitors. You add a **replica**, a second copy of the database that can answer profile queries. The original, called the **primary**, still takes every edit. Now the two machines can share the reads.

In this invented example, you try the new setup on your own profile. You change “Based in Leeds” to “Based in York.” The page says *Saved*. You refresh.

“Based in Leeds.”

## Where did the edit go?

A fresh query on the primary shows “York.” The primary committed your edit and sent a record of it to the replica. The replica received the record and saved it to disk. It's still working through the changes ahead of yours.

**Suppose the site had waited for the replica to confirm the record was on disk before showing *Saved*. What city could you see on refresh?**

| You | Primary | Replica |
|---|---|---|
| Save “York” | Commits “York” | Still shows “Leeds” |
| See *Saved* | Has heard back from the replica | Edit on disk, still shows “Leeds” |
| Refresh | Shows “York” | Answers “Leeds” |
| Refresh again after the replica catches up | Shows “York” | Answers “York” |

At the first refresh, the replica has a durable record of the instruction to change the city. It still needs to **apply** that instruction to the profile that queries read. Applying the records in order is called **replay**.

With **asynchronous replication**, the primary can tell you *Saved* without waiting for the replica. You could instead wait until the replica confirms it has applied the edit. A fresh query there would then see “York.” But every save now depends on that replica, even if the illustrator never refreshes. If it stops answering, saves can stall.

## Who needs to wait?

Ordinary visitors can live with a slightly older bio. As the editor, you want to see at least the change you just saved. If a coauthor has since corrected “York” to “Near York,” seeing that replacement is fine too. This promise is called **read-your-writes**.

If edits are rare and the primary has room, I'd send the editor's refresh straight to the primary for a fresh read and let the replica handle visitors. What would it take to let the replica serve editors too?

Imagine numbering the records in the primary's log of changes. Your save ends at position **820**. Before showing *Saved*, the service records 820 as your minimum in a separate account store. Every device can read the latest minimum there, even when the profile itself is out of date. On the same uninterrupted history, a replica that has applied everything through 820 qualifies. One at 818 needs more time.

Wait for replay **before** the query takes its snapshot, the view of the data it will read. A snapshot taken at 818 can keep showing “Leeds” even if replay catches up while the query runs.

## Which reads can you move?

You've added a second replica. Here are the readings 20 ms after the save. All deadlines run from **now**. Each query starts with a fresh snapshot, bypasses caches and takes 10 ms. Ignore routing time.

| Database | Saved to disk through | Applied through | Capacity and replay |
|---|---:|---:|---|
| Primary | 820 | 820 | 12 extra queries can start together now, then no more this second |
| East | 820 | 818 | Applies 820 in 35 ms, plenty of room |
| West | 819 | 819 | Next update unknown |

You have 60 ms to return the editor's profile. A second request for the same edit has only 25 ms. A directory report can use data up to a minute old, and a separate measurement puts East's view half a second behind.

**Where would you send each request to leave as much room as possible on the primary?** Predict when each answer will arrive.

The report can start on East immediately and finish in 10 ms. The age measurement makes that choice possible. Two positions in a log could span a fraction of a second or an entire afternoon.

The editor's first request can wait for East and finish in **35 + 10 = 45 ms**. The shorter request has only **25 − 10 = 15 ms** to wait. I'd send it straight to the primary and finish in 10 ms. West is closer in the log, but we have no evidence it will be ready in time.

## Optional · What if 20 short requests arrive together?

Start again with all 12 extra reads available on the primary. Each of the 20 requests has the same minimum of 820 and needs its own query. How many answers can you promise in 25 ms?

Only **12**. Give West up to 15 ms to catch up for the other eight. If it can't start those reads by then, report that the updated profile is temporarily unavailable. Showing “Leeds” would break the promise.

Now suppose West can apply through 820 and start eight queries together by 15 ms. All 20 fit. Move those eight starts to 16 ms and they finish at 26 ms. If most reads need this guarantee and the primary routinely runs out of room, consider making saves wait for replay on selected replicas. You'd still have to route refreshes to those copies or check the others.

## Optional · Where the position check falls short

**A minute later, every copy shows “York.”** What served “Leeds” at the time? Even the primary could have used a transaction with a snapshot from before the save. Or a slow request could have fetched “Leeds” before the edit, then put it back in the cache after the old entry was cleared. Record the returned version, cache path, answering database and replay position when the snapshot was taken. Bypass cached answers whose freshness you can't establish.

**West takes over as primary.** Suppose it never received 820 and has since reached 821 with different changes. The number passes the test while your edit is missing. Verify that West's history includes your save before comparing positions.

**An illustrator withdraws an assistant's access at 821.** The assistant's last save was 820. A copy at 820 still grants access. A new permission check begun after the withdrawal must include the illustrator's decision too. If access must still hold when a private file is released, the service must also prevent a withdrawal from slipping between the check and the release.

---

*Sources.* [PostgreSQL replay and snapshots, Meta's cache example and Doug Terry on read-your-writes](../../../research/investigations/comparison/replica.md#evidence-checked-after-the-independent-returns) · [Limits of a minimum position](../../../research/knowledge/freshness.md#when-a-newer-number-is-insufficient) · [Timing calculation](../../../research/extensions/review/distributed.md#independent-checks). The timings and capacities are illustrative.

[Distributed Systems](README.md) · [Full sequence · Consensus and leader election →](consensus-and-leader-election.md) · [Route map](../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Short route · Service levels and monitoring →](../reliability/service-levels.md)
