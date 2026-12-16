# The desk opens in eight minutes. Which bookings can you honor?

**A final exercise in recovery.** You run the reservation service for a conference center. At 08:52 the front desk calls. “People are already lining up. Can I print the room lists? And what's the answer for Jo?”

Take a sheet of paper. Leave space for three answers from your shift team — what the desk can do now, what an engineer must prove before changing that answer, and who will call Jo by 09:00. All records and timings here are invented.

## 08:52 · Read the receipts

A receipt means the desk owes a decision. A confirmation grants exclusive use of a room from the agreed start until the end, when the next booking can begin. A cancellation takes effect when the service commits it. Money can be returned separately. A verified desk list must include every current confirmation and exclude every cancellation.

Last night a release added partial refunds. This morning the new worker began hanging on payment calls. The previous release starts cleanly on a current copy of the database. Here's what else you know.

| Record | Evidence at the desk |
|---|---|
| West 2 | Jo holds a confirmation for 09:00–10:00. The single authoritative database shows a committed cancellation at revision 42. A printed list from revision 41 still shows Jo. |
| West 2 | Lee has a later receipt for the same hour. Nobody has approved the request. |
| Jo's payment | Jo is entitled to the full deposit of 120 back. The provider has settled a refund of 30. A second refund for 70 was dispatched under a different, recorded identifier. The connection closed without a reply. The dispatch journal is complete. These are the only two attempts. |
| East wing | The database contains every acknowledged change. No East room, staff allocation or payment account depends on West. Its list can be read separately. |

The old release interprets every order without a full-refund marker as refundable for its original amount. Jo's order has no such marker. Here “settled” means the money has reached Jo. Each attempt can settle only once, but distinct requests can exceed the deposit in total. The old and new workers both know how to take a queued job. Stopping requests at the front door leaves those jobs running.

**Stop here and write your 08:52 handover.** Would you restore last night's backup, put the old release back in service, leave the new one running unchanged, or stop selected operations? Tell the clerk what to do about East, Jo and Lee. Name the person responsible for the next update. Keep this first answer and amend it as the evidence changes.

## 08:53 · Separate the three answers

Restoring yesterday's data can reinstate Jo's booking and erase the second dispatch. Going back to old code on today's data can offer **another 120** even if only 30 has settled so far. Waiting for the new workers to sort things out can occupy the people and machines needed for the desk. A working health check settles none of these.

A defensible response keeps the current database. Suspend new refund attempts at the point that authorizes sends, including retries from existing workers. Test that a paused worker waking with an old job cannot send. Keep recording incoming settlement evidence. Check the provider for attempts already sent. Killing a local process cannot recall a payment.

Print East from a fresh, complete view after stopping or accounting for further changes to the list. In West, retire the stale list. Tell Jo that the cancellation stands and that the second refund is being checked. Tell Lee that the request is still pending. If the approval path can commit independently of the disabled worker, recheck every competing claim and staffing limit in the same protected decision as the allocation. Only a successful commit entitles Lee to a confirmation. Otherwise hold approval. The absence of Jo on the next printout cannot grant Lee the room.

## 08:54 · Can the desk actually get its lists?

Ten workers serve the desk and the payment queue. Six are stuck waiting on remote calls. They hold no database connections. The other four are free and no more payment jobs can start. There are 24 independent list requests ready now. Each occupies one worker and one database connection for exactly 40 seconds. No other work competes. The last list must be ready **by 08:59**.

Choose whether to borrow more workers. First assume four free connections, then two. A worker cannot accelerate a list already in progress.

With four of each, six waves finish in 240 seconds, at **08:58**. Preserve the minute of slack. With two connections the same work takes twelve waves, or eight minutes. A bigger worker pool buys nothing. In five minutes only seven complete waves fit, so **14 lists** can finish. Get the desk to identify which rooms open first, give the remaining ten a revised time and seek independent capacity. If every list is essential at opening, escalate the delay now.

This calculation assumes a coherent list remains valid through use. If bookings can change while people queue, give the desk a way to receive and acknowledge corrections or verify each booking against current records at entry. Reopening approval for Lee changes the printing plan.

## 08:56 · The provider's search says “no result”

The search lists only settled refunds. A delayed request can still settle. A colleague says, “If the 70 went through we're done.” Before reading the table, split the 120 into three amounts. How much has definitely been returned? How much could still settle? How much has never been sent? Decide what to tell Jo if the provider later reports each of these outcomes for the **same second operation**. Assume dispatch stays paused throughout.

| New evidence | Defensible next action |
|---|---|
| Settled for 70 | Match the provider, operation, order, currency and amount. Record the settlement once. Jo has received 100. The desk still owes 20. |
| Definitively failed, with no outstanding attempt able to settle | Only 30 has been returned. The desk owes 90. Verify the obligation and use the provider's documented recovery procedure once the corrected path is safe. |
| Still missing from settled results | Keep the 70 reserved. Sending 90 afresh could bring the total to 190. The remaining 20 has never been sent and is still owed even if the 70 settles. |

No new send is authorized during the pause. Once the repaired path can reserve an amount and check the balance in one operation, **up to 20** could go ahead while the 70 is still unresolved, if the provider permits it. Give the 20 its own identity and check for it again before acting on a late answer about the 70.

## 08:57:20 · “Lee's here. Can I say yes?”

You started with four workers and four connections. Twenty lists have finished, including a corrected West 2 list with no one booked at 09:00. The desk has collected the obsolete copies. No other changes are allowed before opening. All 24 lists must now be current by 08:59.

Lee needs no deposit. Checking and committing Lee's request takes one worker and one connection for 40 seconds. If it succeeds, replacing the West 2 list takes another 40 seconds **after the commit**. The clerk can exchange the copies immediately. The desk can keep Lee's request pending while it prepares to open.

Maintenance takes one connection away just before the next wave. **Can you fit Lee in?** Try again with two connections taken away. Write the start times before reading on.

With three connections, start two unfinished lists and Lee's decision now. At 08:58 start the last two lists and, if Lee won the room, print the replacement for West 2. All finish at **08:58:40**. Leave Lee until the second wave and a successful decision would push the replacement to 08:59:20.

With two connections only four jobs fit in the remaining 100 seconds. Finish the four lists. The bookings lead should tell Lee by 08:59 that the request is still pending and arrange a new decision time. To approve sooner, the desk would need another way to keep all lists current. Writing Lee's name on the paper before a successful claim saves time by giving away a room the desk hasn't secured.

## 08:58:40 · Hand the desk to the next shift

Take the ending where maintenance left two connections. The search still shows no result. Finish your handover before looking at ours. What did you learn since 08:52? Which promises still need someone to act?

> Open from the corrected lists at 09:00. The bookings lead will tell Lee by 08:59 that the request is pending and arrange another decision time. The desk lead will call Jo by 09:00 to confirm the cancellation and the 30 returned. The payments lead will check the 70 with the provider, keep the unsent 20 on the work list and report again at 09:15. Refunds stay paused. The duty engineer will test the repair with the settled 30, the outstanding 70 and an old queued job before enabling dispatch.

## What would change your mind?

Suppose a compatible intermediate release can read the remaining balance, refuses to spend money already reserved by an unresolved attempt, recognizes repeat deliveries and preserves both records through unrelated edits. Run those checks against the actual fallback. Show that a delayed old worker can no longer commit or initiate a fresh payment and that the repaired path can handle the queue alongside desk traffic. Returning to that release can now cost less downtime than waiting for a forward fix.

Compare this handover with your first one. A different order of reopening can work. It must still account for each promise, the resource needed to keep it and the person left waiting when evidence runs out.

**Trace the reasoning.** The [fallback checks](../../research/knowledge/return.md), [uncertain payment histories](../../research/knowledge/commitment.md#after-the-reply-disappears) and [resource schedules](../../research/knowledge/capacity.md#the-cost-of-lending-an-idle-place) support separate parts of this exercise. They supply no measured recovery time for this fictional venue.

[Back to the journey](README.md) · [Month · day 20](month.md#week-4--operate-the-service-people-already-depend-on)
