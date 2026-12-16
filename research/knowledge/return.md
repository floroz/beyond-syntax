# What would going back actually restore?

An old release starts. Its database opens. It reads a paid order for 100. Can it safely refund 100?

Suppose the new release already refunded 30. The old one recognizes only open, cancelled or fully refunded orders. For a fresh request it reads the original total and status, consulting receipts only for repeat requests. It can't tell this order from one with the whole 100 still available. Even a database containing the precise receipt cannot save a program that never consults it. Replaying a cancellation that the old copy missed might take seconds. Replaying the partial refund forever cannot teach that program what 70 means.

This [constructed downgrade](../investigations/migration.md#name-the-last-safe-return) separates **being behind** from **being unable to express the next decision**. Try the exact fallback. It must reject a fresh refund of 100, answer a retry of the original 30 without paying again and preserve the 30 through an unrelated edit. A compatible intermediate release might do it. Keeping partial refunds disabled until the move is accepted can avoid the extra constraint altogether.

## Where a planned move can fail

If demand still fits, deferral preserves a simple path. Otherwise choose how long callers may wait. [GitLab](../investigations/migration.md#what-could-the-decision-makers-know) could serve CI reads on a new cluster while writes still went to the old one. Stopping clients gave time to check the split before new public writes could strand work on the destination. The account gives both a 93-minute migration and a two-hour downtime description. The precise user-visible interruption remains uncertain. Stripe's subscription move had to preserve service. Copying active writes, scanning for untouched objects and comparing reads addressed different risks. The account leaves open how failed second writes were repaired. These reports do not measure rival methods on the same job.

For a move of one merchant with the rest of the service running, the hard part is proving exactly when a record stops being changeable at the old location.

* Pair the base copy with a complete stream of changes from its boundary. A gap between them can lose a cancellation. A late base row can overwrite a newer cancellation even if repeating that copy always produces the same result. Protect the newer version, including deletion, or apply the changes after loading the base.
* Compare independently enumerated identities in both directions at a common point, then compare what the next business operation would do. Two stores can each have two orders and disagree about which two. Once the keys agree they can still disagree about which order to ship. Carry the [evidence for retries](commitment.md#after-the-reply-disappears) with the records.
* Stop old commits and account for open transactions. Suspend a global expiry job before the switch. Try resuming it on the old connection, then reconnect that same old code to the new store. A route change can miss the first case. Closing old connections can miss the second. Test delayed old payloads in new workers as well.

The [investigation](../investigations/migration.md#evidence-that-changes-the-answer) distinguishes traffic assigned to a new path from traffic that reached it, returned comparable results and actually served a customer. A successful sample of popular records cannot certify a dormant job. A [comparison with a shared blind spot](evidence.md#what-a-passing-comparison-missed) can certify even less.

## The clock runs on the way back too

Suppose an announced pause is limited to 600 seconds. Returning takes 120 seconds and detecting trouble and deciding takes 60. Start deciding to abort by second **420**. If a private opening check can fail in its final second and takes 60 seconds, start it by **360**. Starting it at 420 can take the pause to 660. The [reviewed calculation](../review/histories.md#migration) assumes the old side remains safe, no public writes have escaped and return includes usable service under retries. A newly discovered writer with unknown effects can invalidate both timed exits.

Keeping the service open can win even with the same allowed pause. If 36,000 changes remain, 800 can be verified each second and 600 arrive, the copy can catch up in 180 seconds while open. At 850 arrivals it falls further behind. A quiet period can make the final hold tolerable. Measure the hold and backlog against [the original arrival times](capacity.md#reconstruct-the-demand-before-sizing-the-cure). A promise of completion cannot be met by changing the response to mean queued.

## When neither copy is a fallback

In [GitHub's October 2018 account](../investigations/recovery.md#what-could-the-responder-defend-at-github), a controller majority could promote a writer without possessing every application change. Once both sites had unique writes, switching either way left work to reconcile. The reported 954 writes were on one busy cluster. The company's assurance about user data appeared alongside ongoing reconciliation. There is no itemized settlement record in that account.

Start from the last common point and preserve both sides. Could a change present only on one side invalidate the next operation on the other? Two independently appended notes with unique identities and no other constraint may combine by taking both. Two confirmed sales of the last seat cannot. Keep the two claims and any issued tickets visible to the people resolving them. A uniqueness rule that drops one claim hides the dispute. Reopen independent inventory when its separation is established. A shared balance can defeat an apparent customer boundary.

Conversely, an applied successor with complete accepted history, exclusive authority, sufficient serving capacity and the promised durability can reopen promptly. Waiting for unrelated repairs adds outage time. A [newer version number](freshness.md#when-a-newer-number-is-insufficient) alone cannot establish that history.

## Which debts survive a correct restore?

A branch stayed at A. Or it moved A → B → A. A mirror of today's head needs A in either case. A record of every accepted push requires two entries in the second history. Even finding object B doesn't show the branch ever pointed to it. Rebuild the mirror from a complete snapshot when deletes and newer changes can be preserved. Recover missing transitions from an independent record when those transitions were themselves promised.

A backup can likewise be valuable without being safe to install. [Restore a deleted document beside production](../investigations/recovery.md#can-this-backup-repair-this-unit), keep the restored copy from publishing, then recover just the validated content against the current version. Replacing the whole store could erase another person's edit and reinstate a withdrawn grant. A wholly isolated store with no later work to preserve can justify a simpler full restore.

Service can reopen while exceptions still have owners and deadlines. Track which effects were completed, superseded, remain uncertain or were explicitly waived by someone entitled to accept the loss. [Permission to stop damage](authority.md#who-can-correct-the-result) need not include permission to abandon a customer. Delay can decide the issue too if the last evidence expires.

[Knowledge base](README.md) · [Migration](../investigations/migration.md) · [Recovery](../investigations/recovery.md) · [Critical review of both](../review/histories.md)
