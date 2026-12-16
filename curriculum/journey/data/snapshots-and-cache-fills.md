# Snapshots and cache invalidation · Why did my confirmation disappear?

At 09:00 the desk gives Uma a receipt. Her request is pending at revision 41. The desk owes a decision and holds no room. At 09:02 she receives confirmation at revision 42. She opens the booking again and sees **Pending**.

There is one ordered history for this booking. No cancellation has happened. The database that accepts changes is called the primary. A standby copies its changes. A cache holds answers from earlier reads. Uma must see at least the revision she was promised. The manager's daily report may be a minute old, provided its totals describe a single point in time.

## Pick the first piece of evidence

You can route reads to the primary, clear the cache, or wait for the standby. Which would you try? First write down one observation at the failed read that would make your remedy irrelevant. Tomorrow's check shows all three paths returning 42.

## Reconstruct the minute

These are three separate histories that produce the same screen. See how far your remedy gets in each.

**A reader kept its place.** In PostgreSQL 18, a transaction using Repeatable Read first queried revision 41 on the primary. That read established a snapshot, the set of committed changes visible for its later ordinary queries. Uma's confirmation committed elsewhere on the same primary. The original transaction queried again and still saw 41. Record when the snapshot was taken. Compare a new transaction on the same primary with the old one, bypassing caches. Merely beginning a transaction before the save doesn't establish that it read the older snapshot.

**A copy was behind.** The standby had written the change log to disk. It had yet to apply the change to the data visible to queries. Record which standby served the request and how far it had applied the log when the snapshot was taken. Compare that point with the confirmation's commit position on the same history. After it catches up, take a fresh snapshot there. Waiting for a different standby won't change this one.

**An old reply arrived last.** An earlier cache miss started a lookup and got 41. The reply stalled. Revision 42 committed and its invalidation cleared the entry. Then the old reply arrived and filled the empty slot with 41. A fresh direct read and a cache hit now disagree. Record the order of lookup, invalidation and publication. Reproduce the delay by holding the old reply until after invalidation.

## Try to repair the third history

A colleague proposes checking the current revision just before putting the reply in the cache. Where would you pause the writer of 41 to defeat this?

Pause it **after** it checks that 41 is current. Commit 42 and process its invalidation. Resume the writer. It still publishes 41. Even clearing an already empty entry loses the fact that 42 was seen.

For this cache, raise the booking’s minimum revision to 42 and discard any older entry together. A delayed invalidation for 41 must never lower that minimum. Test incoming replies against both the minimum and any newer cached value, then publish in the same indivisible operation. A late 41 now fails even in an empty slot. Keep the minimum through eviction for as long as old replies can arrive. That costs memory and coordination. It still leaves the interval before the invalidation arrives.

For Uma, carry 42 forward from the confirmation and check every answer against it. If the answer is older or lacks a revision, use a fresh authoritative read or wait for a suitable copy within the request budget. If neither works, report that the state couldn't be verified. For a low-volume desk I'd start with a fresh primary read after confirmation and avoid maintaining this cache until its benefit is clear.

## Give the report a different test

The manager reads the count for A, then the count for B. In between, the desk moves its only booking from A to B in one commit. Can both reads be current and still add up to two?

Yes. The A query counted the booking before the move and the B query counted it after. One query over both rooms or both reads on the same fixed snapshot will count it once. A standby can serve the report if that snapshot is within the allowed minute. Suppose the snapshot includes changes only through 09:01:20. A report computed at 09:02:00 meets the limit then. Served from cache at 09:02:25, it is 65 seconds behind and fails. A new cache entry alone cannot prove freshness.

Now suppose the door attendant must honor a cancellation that committed before entry was checked. Is Uma's minimum of 42 enough? Revision 43 might already have canceled the booking. A read of 42 passes her test and opens the door incorrectly. Check current authority for that decision, accepting the wait or withholding entry if the check cannot complete.

*Evidence.* These are fictional alternatives, adapted from the [reviewed histories and cache counterexample](../../../research/review/placement.md#0508--three-histories-and-a-failed-remedy). No production incident is attributed to any of them.

[Data Systems](README.md) · [Full sequence · decide where writes belong →](partition-keys-and-sharding.md) · [Month · day 12](../month.md#week-3--work-leaves-the-process) · [Day 13 →](../distributed/replication-and-read-consistency.md)
