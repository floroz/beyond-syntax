# Replication and read consistency

Your directory of illustrators gets thousands of profile views for every edit. At peak times, illustrators wait to save their work while the database serves all those visitors. You give visitors a second copy of the directory to read from. The original still takes every edit and sends the changes across.

You try the new setup on your own profile. You change “Based in Leeds” to “Based in York.” The page says *Saved*. You refresh.

“Based in Leeds.”

## Where did the edit go?

The original database shows York. Your refresh went to the copy called East. East has two jobs. It saves the numbered instructions it receives to disk. Then it works through them in order, updating the profiles people can read.

When the site says *Saved*, East has your edit on disk. Here's where it is in the list.

- Through 818, East has updated the profiles. Yours says Leeds.
- 819 changes someone else's profile.
- 820 changes your city to York.

Each refresh reads the profile as it stood when the query began. **Start a refresh, let East apply both waiting changes, then deliver the answer.** Write down the city on East and the city on your screen. Now move just the start of the query to after East applies 820. What changes?

<details>
<summary>Interactive experience · Freeze a profile while East catches up</summary>

Put East's live Leeds profile above two numbered strips, *On disk* through 820 and *Applied* through 818. Mark the York instruction at 820. In the first run light up *Saved* as soon as East confirms 820 is on disk. The editor can refresh as soon as that notice appears.

Offer *Start refresh* and *Apply through 820*. Pin a copy of the profile and its position at the start of the query. Leave it beside East's live profile as East catches up. Ask which city will arrive before delivering the answer from the pinned copy. Allow another refresh once East catches up.

After the first result, rewind to change the order or make *Saved* wait for East to apply 820. Keep the refresh unavailable until the notice appears and show any extra wait on the save itself. This local sequence uses one log and fresh queries with no cache.

</details>

Both times East ends up showing York. The first refresh still returns **Leeds at 818**. The view it keeps for the life of the query is its **snapshot**. Start the query after 820 and the snapshot shows **York**.

The original database is the **primary**. East is a **replica**. The primary sends East a numbered list of changes called a **log**. Working through those changes in order is called **replay**. The delay between a change on the primary and its appearance on the copy is one form of **replication lag**.

What did waiting for the disk receipt buy? East already has the instruction if it needs to restart. It still has work to do before that instruction affects a query. With **asynchronous replication**, the primary can acknowledge the save without waiting even for the receipt.

**Move the *Saved* notice to the moment East confirms it has applied 820.** Can a refresh begun on East after that notice still return Leeds? What if East stops applying changes but keeps saving them to disk?

The next fresh query there can see the edit. But now every save waits for replay on East, even if the illustrator never refreshes. A stalled replay can leave the illustrator waiting with the edit safely on both disks.

## Who needs to wait?

Ordinary visitors can live with a slightly older bio. As the editor, you want to see at least the change you just saved. If a coauthor has since corrected “York” to “Near York,” seeing that replacement is fine too. This promise is called **read-your-writes**.

**Would you make every illustrator wait longer to save, or change where the site sends the next refresh?**

If edits are rare and the primary has room, I'd send the editor's refresh straight to the primary for a fresh read and let the replica handle visitors. Only the person who just saved needs special treatment. A visitor can still see “Leeds” for a little while.

Suppose the site sends editors back to the replica after one second. On a busy day the replica takes three seconds to apply your edit. Refresh after two seconds and you're back in Leeds. A timer only works if you can put a reliable upper bound on the delay.

## How can the copy prove it's ready?

Let the edit carry a minimum position into the next read. A copy qualifies as soon as it has applied everything through **820** on the same history. Check that *before* taking the snapshot.

How would a refresh from your phone know about an edit you made on your laptop? Here the service saves 820 as the minimum for your account before showing *Saved*. A separate store keeps the highest such number and always returns the latest minimum to every device. That extra lookup is part of the cost.

## Which reads can you move?

You've added a second replica. Here are the readings 20 ms after the save. All three databases follow the same log. Entry 819 leaves the city unchanged. All deadlines run from **now**. Each query starts with a fresh snapshot, skips any previously saved answers and takes 10 ms. Assume you already know the minimum and ignore routing time.

| Database | Saved to disk through | Applied through | Capacity and replay |
|---|---:|---:|---|
| Primary | 820 | 820 | 12 extra queries can start together now, then no more this second |
| East | 820 | 818 | Applies 820 in 35 ms, plenty of room |
| West | 819 | 819 | Room for these three queries now, next update unknown |

Two requests for the editor's profile arrive together. Both need at least 820. One has 60 ms to finish and the other has 25 ms. A directory report can use data up to a minute old, and a separate measurement puts East's view half a second behind.

**Route all three requests while leaving as many primary starts free as possible.** For each one, pick a database and decide whether to start now or wait for replay. Write down the snapshot position and finish time you can promise. What evidence would you need to move the shorter request to West?

<details>
<summary>Interactive experience · Route three reads against the clock</summary>

Reset to the table's common instant. Keep the two positions on each database, East's measured age and its 35 ms replay marker visible. Give the primary twelve slots available only at time zero. Place the report and two editor requests beside a shared clock with deadline marks at 25 and 60 ms.

Assign each request to a database. Offer an immediate start or, on a lagging replica, a wait for 820. Reserve primary slots immediately. Draw each wait, pin the snapshot when the query starts and extend its bar by 10 ms. Compare version or age separately from finish time. Leave an unknown wait open without inventing a speed for West. Reallocate from zero to try another plan. Calculate the bars locally using the given times. Queries run independently with no network cost.

</details>

I'd send the report to East immediately. It finishes in 10 ms. The half-second age measurement puts the snapshot inside the minute the report allows. West could serve it now too, since its snapshot includes everything East has applied. Two log positions alone could span a fraction of a second or an entire afternoon.

Start either editor query on East immediately and it too finishes in 10 ms, with Leeds. The 60 ms request can wait for East instead. Its snapshot includes 820 and it finishes in **35 + 10 = 45 ms**.

The shorter request has only **25 − 10 = 15 ms** to wait. I'd spend one primary start now and finish in 10 ms, leaving **eleven starts** for other requests arriving at this instant. West is closer in the log. To rely on it we'd need to know it could apply through 820 and start the query within those 15 ms.

## Optional · What if 20 short requests arrive together?

Start again with all 12 extra reads available on the primary. Each of the 20 requests has the same minimum of 820 and needs its own query. How many answers can you promise in 25 ms?

Only **12**. Give West up to 15 ms to catch up for the other eight. If it can't start those reads by then, report that the updated profile is temporarily unavailable. Showing “Leeds” would break the promise.

Now suppose West can apply through 820 and start eight queries together by 15 ms. All 20 fit. Move those eight starts to 16 ms and they finish at 26 ms. If most reads need this guarantee and the primary routinely runs out of room, consider making saves wait for replay on selected replicas. You'd still have to route refreshes to those copies or check the others.

## Optional · Where the position check falls short

**This time you only have a screenshot of “Leeds.”** A minute later, every copy shows “York.” Can you blame a replica? Even the primary could have used a transaction with a snapshot from before the save. Or a slow request could have fetched “Leeds” before the edit, then put it back into a cache of saved answers after the old entry was cleared. Record the returned version, cache path, answering database and replay position when the snapshot was taken. Bypass cached answers whose freshness you can't establish.

**West takes over as primary.** Draw a fork after 819. Keep the York edit at 820 on the original line. Put two unrelated changes on West's line at 820 and 821. Would you serve the editor from West now?

<details>
<summary>Interactive experience · Follow York across a change of primary</summary>

Split a local copy of the log at 819. Advance West twice without receiving the York entry. Let the reader inspect West's 821 by number, then trace its predecessors back to the fork. Show the resulting city beside the original save receipt and mark the entries the two histories actually share.

</details>

West passes the numeric test while the city is still Leeds. Verify that West's history includes your save before comparing positions.

**An illustrator withdraws an assistant's access at 821.** The assistant's last save was 820. A copy at 820 still grants access. A new permission check begun after the withdrawal must include the illustrator's decision too. If access must still hold when a private file is released, the service must also prevent a withdrawal from slipping between the check and the release.

---

*Sources.* [PostgreSQL replay and snapshots, Meta's cache example and Doug Terry on read-your-writes](../../../../research/investigations/comparison/replica.md#evidence-checked-after-the-independent-returns) · [Limits of a minimum position](../../../../research/knowledge/freshness.md#when-a-newer-number-is-insufficient) · [Timing calculation](../../../../research/extensions/review/distributed.md#independent-checks). The directory, timings and capacities are illustrative.

[Distributed Systems](../README.md) · [Full sequence · Consensus and leader election →](../consensus-and-leader-election/lesson.md) · [Route map](../../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Short route · Service levels and monitoring →](../../reliability/service-levels/lesson.md)
