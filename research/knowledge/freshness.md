# I saved revision 8. Why am I seeing 7?

The save succeeded. The next page shows the old address. A minute later support sees the new one. That last observation fits several histories, including one where every database replica was current throughout.

In this [constructed address case](../investigations/comparison/replica.md), revisions increase for one address on one history. A later legitimate edit can replace the editor's value. Give the editor a precise promise first. **After a successful save, a subsequent read must include that save or a later change that supersedes it.** This is read-your-writes. It does not require the latest edit by anybody in the world. If the editor merely *saw* 8 on another page and expects never to go backward, earlier observations matter too. That is a different promise, monotonic reads.

## Locate the old answer

Record the object and revision actually returned, the answering process, cache hit or miss, the database that actually served it and when its view of the data was taken. Keep ordering evidence from the original request. The following controls distinguish mechanisms in a reproduction. Finding one possible history cannot identify an unrecorded past one.

**A replica received 8 but still served 7.** A standby can have the bytes safely on disk without having applied them. Compare the save's commit position with replay on the answering standby when the query took its snapshot. A snapshot is the view of committed data the query can see. Bypass caches and take a fresh view there after replay. Waiting for durable receipt or for application on a different standby leaves the original failure possible. Map the application's revision to the right database history before comparing positions.

**The cache forgot it had moved on.** Pause a cache miss after it fetches 7. Save 8 and process the message that removes the old entry. Release the reply carrying 7. If it fills an empty slot, the next reader can get 7 from a fully caught-up system. A second check just before inserting sounds persuasive. Try this order instead.

```
check that 7 is current  →  commit 8  →  invalidate 7  →  publish 7
```

To prevent resurrection after invalidation, compare and publish as one operation relative to invalidation. Retain the newest required version or equivalent evidence across ordinary eviction until all older fills are harmless. Test eviction with the reply still delayed. Even a correct implementation leaves the interval *before* invalidation arrives. A reader carrying its own minimum can reject 7 during that interval.

**The primary itself answered 7.** In PostgreSQL 18 a repeatable-read transaction can reuse a snapshot established by an earlier statement. Another transaction then commits 8. Compare the old transaction and a new one on the same primary, without the cache. Merely beginning a transaction before the save is insufficient if it hadn't taken its view. Renewing the snapshot can fix this route. Doing so halfway through a report that promises a single view would break that report.

These distinctions come from the [PostgreSQL, Meta and consistency passages](../investigations/comparison/replica.md#evidence-checked-after-the-independent-returns) and the [review's failed remedy](../review/placement.md#read-consistency--three-histories-and-a-failed-remedy). They are possible executions, with no production attribution.

## Decide how much waiting to buy

For a few editors, bypass the cache and take a fresh read on the authoritative primary after the commit. If the extra trips are expensive, carry a minimum for this address from the save across processes and outside the disposable cache. Accept a versioned hit at 9 on the same history. Reject 7 and unknown versions on every route, including the client. Wait for a suitable copy, fall back to a suitable authority or tell the person the current answer is unavailable. Opaque provider tokens follow their own contract. The numbers here belong to the example.

When almost every read needs the same guarantee, waiting for remote application at commit can move the wait to writers. That protects only the participating copies under the stated protocol. Price an unavailable standby, fallback load and still-stale application caches before [moving reads off the writer](sharding.md). A count allowed to trail by a minute may need only evidence that the actual lag fits. A minimum from a save made yesterday cannot establish that either.

## When a newer number is insufficient

Change what 8 means and the remedy changes with it.

- **Someone else withdrew access at 9.** The helper's remembered 8 still admits 8. A minimum stored with an old document may be older still. For a check beginning after a completed withdrawal, require an order covering that withdrawal and every input to the decision. For an act that must still be permitted when performed, [close the gap between check and use](authority.md#what-if-the-old-owner-acts-first). A truthful read can become obsolete before the act.
- **The new primary lost 8 and assigned 9 on a different branch.** No wait for replay on that branch can supply the missing change. [Reconcile the histories](return.md#when-neither-copy-is-a-fallback) before treating the number as proof.
- **A downstream service was owed a notice for 8.** Even a legitimate replacement at 9 can leave the notice outstanding. A reader needs the surviving value. A subscriber may need [each transition](return.md#which-debts-survive-a-correct-restore).

The same version test is useful, inadequate or irrelevant depending on whose earlier action must constrain this answer.

[Knowledge base](README.md) · [Replica comparison](../investigations/comparison/replica.md) · [Placement and replica audit](../review/placement.md)
