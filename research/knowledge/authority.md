# Who can still act?

Two organizers see the same room free. A former owner sends a delayed update. A patient asks for a helper's access to end. In each case an earlier observation might have been perfectly accurate. What matters now is **where the next decision takes effect**, and which other decision must constrain it.

## Both requests can be legitimate

Suppose booking a room from 10 to 11 leaves it free at 11. A booking for 10:30 to 11:30 overlaps it. A rule rejecting only identical start times misses this. For the same room and positive-length intervals, check whether *each* starts before the other ends. Letting both organizers see “available” and then independently inserting different rows can leave two firm confirmations.

If the promise is only to consider a request, keep both and have someone adjudicate before confirming. That costs waiting time and a reviewer. For an immediate answer, a [database exclusion rule](../investigations/conflicts.md#firm-reservations-at-one-authoritative-database) can enforce the overlap condition at commit across all writers. Locking a stable room record and then reading a fresh schedule can be easier to understand, at the cost of serializing compatible times and relying on every writer to participate. Locking the results of an empty search locks no room record.

Keep room exclusion in place. Now three rooms share staff for two simultaneous sessions. One is booked. Two transactions each count one and book the other two rooms independently. Every pair of sessions is legal. The triple isn't. Enforce the **peak concurrent count** over the requested interval. Counting every session touched would reject legitimate requests when existing sessions run back to back.

Every participant could lock a shared staffing record through commit, then check the schedule in a fresh statement after acquiring the lock. A waiting transaction with an [old fixed snapshot](freshness.md#locate-the-old-answer) can still miss a predecessor’s booking even after locking the unchanged staffing record. Alternatively, require every participant to make the full decision in a serializable transaction, so successful results can be explained by some one-at-a-time execution. After a conflict, repeat the reads and the choice, including alternative times. Retrying just the insert preserves an obsolete conclusion. Test both a crowded hour and disjoint times. Unnecessary refusals and a caller that keeps losing its turn matter alongside double bookings. [Staffing example](../investigations/conflicts.md#when-two-different-rooms-must-compete) · [Review](../review/effects.md#conflicting-claims).

## What if the old owner acts first?

A receiver remembers generation 6. Ownership changes from 7 to 8. Require the receiver to apply only greater generations and to remember the new number atomically with the effect.

* New write 8 arrives, then delayed 7. The receiver rejects 7.
* Delayed 7 arrives after transfer but before 8. The receiver accepts it. Later 8 can leave the same final state as the first run.

The second history meets a promise to prevent regression. It breaks a promise to exclude the former owner immediately upon transfer. Pause the successor and inspect intermediate effects. A receiver that hasn't heard about transfer cannot distinguish the second prefix from a world in which 7 still owns the resource.

For stricter exclusion, order the authority change and the protected effect together. For example, install current authority at each affected recipient before declaring the transfer complete, then check it with each mutation. An unreachable recipient may delay completion. Confirm the successor can proceed even if 7 never sends anything. Keep owner identity separate from a plan's order within one term. Reusing an old lease ID after an intervening owner can allow an old message to match again. [Two meanings of takeover](../investigations/conflicts.md#two-different-meanings-of-a-takeover).

The [AWS DNS account](../investigations/conflicts.md#what-happened-to-dynamodb) describes a race between peers. It supplies no reported ownership transfer. A delayed publisher replaced a newer plan and cleanup removed material that had become active. A second obligation emerges. Before reclaiming an object, rule out both existing users and future republication of a retired reference. Guarding just one endpoint's generation cannot prove every endpoint has finished. This resembles [returning a rented array](lifetime.md#a-timeout-leaves-two-independent-questions), but a published reference can become live again through another writer even after the last current reader leaves.

## A withdrawal can leave work behind

In the [document permission example](../investigations/delegation.md#two-fresh-requests-one-removal), an old revision carries a minimum permission version of 10. The only grant ends at 20. A later edit checked at 30 carries that newer minimum. For requests beginning after withdrawal, a permission view at 19 can still satisfy the old revision's minimum while failing the new one. The numbers represent order. This is a possible history under the minimum alone, with no claim about a particular deployment.

If every new request must respect completed removals, cover the whole policy decision, including group membership and [every serving path](freshness.md). If a check can race use, decide whether the action itself must be ordered with withdrawal. An independent grant still in force can justify access in its own right. An already delivered copy is a separate problem.

A person who withdraws a helper's access may still need help. For a recurring request, practice staff could handle each cycle, or a named helper could request eligible items and track outcomes under a narrow grant. Submission alone is weak if no one knows who follows up. When help ends, stop future actions under the grant and have the practice take over already accepted work. Automatically cancelling it could interrupt care. The [English service evidence](../investigations/delegation.md#withdrawal-is-also-a-handoff) is distinct from the document protocol.

A truthful notification to a shared device can itself reveal a private change. In the [reviewed Medicus workflow](../review/services.md#delegation--narrow-the-notification-claim-keep-the-old-revision-counterexample), automatic messages depend on the professional determination. Removing a friend needn't imply self-management. Suppressing messages cannot hide a failed next login. A safe contact route and continuity require people with time and authority. Arranging them mustn't delay urgent protection.

## Who can correct the result?

A worker may be authorized to stop a job without being authorized to discard a customer's claim. A reviewer may understand the fault without power to stop collection. The [Marine Drive correspondence](../investigations/responsibility.md#marine-drive-july-2004) shows why even a fresh analysis can leave a question open.

A branch operator challenged his dismissal. He questioned why moving a shortage to an account for unresolved amounts appeared to produce a credit one week but apparently failed to do so two weeks later. The hearing addressed a disputed balance. A new analysis was sent on 8 July 2004 and the appeal was dismissed by a letter dated 9 July. The record doesn't establish that the specific written counterargument reached the decision maker in time. The dates cannot tell us how much opportunity anyone had to respond. Two calculations illustrate the issue. Both `3,509.18 − 7,021.44` and `0 − 3,512.26` give `−3,512.26`. Repeating the net cannot tell whether a transfer appeared where it should or how it affected the amount sought.

A later civil judgment accepted the shortfalls on a broader record. The [review of the original scan](../review/services.md#lead-follow-up-on-the-printed-figures) confirmed an internal £100 discrepancy in a witness statement. Neither that discrepancy nor a missing display entry establishes an extra charge. The practical choice at the earlier point was whether to require a reconciliation of the entries before deciding. A delay on the appeal would itself have required separate powers to stop other consequences.

In a billing dispute, give a second local reader and a settlement specialist the same records, objection and time. Can either identify an existing credit the first decision missed? Then hold the finding fixed. Can an adviser and an empowered reviewer each get the correction applied before collection? These [proposed comparisons](../investigations/responsibility.md#does-changing-the-reviewer-change-the-finding) separate access, expertise and power. More reviewers can add delay without adding any of them. When the distinguishing record was never made, the problem moves back to [what can still be established](evidence.md).

[Knowledge base](README.md) · [Conflicting claims](../investigations/conflicts.md) · [Delegation](../investigations/delegation.md) · [Responsibility](../investigations/responsibility.md) · [Service review](../review/services.md)
