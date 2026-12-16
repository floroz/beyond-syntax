# Reconciliation · Which obligations expire first?

The desk is serving again. A transport partner still needs the passenger changes for confirmed bookings. At 08:50 the partner verifies that 90 old changes are still unapplied. Each affects a different passenger. Forty concern the first shuttle and must be accepted by 09:00. The other 50 are due by 09:30.

Six new changes arrive at the start of every minute. Each must finish by the end of that minute. The partner accepts nine distinct changes per minute including the cost of retries. Work is independent and equally expensive. Nothing is partly complete. Assume a steady rate with no other limits.

**Give the shift lead a schedule.** Would you run oldest first, reserve space for new changes, or call the partner now? Decide how many old changes will still be missing from the first shuttle's list at 09:00.

## Check the first departure

In ten minutes the partner can accept 90 changes. New passengers need 60 of those places. Even reserving all 30 remaining places for the first shuttle delivers only 30 of its 40 changes. Processing all 40 first moves at least ten misses to new passengers.

Call the partner now. At nine per minute the queue could empty in 30 minutes while at least ten passengers miss their update deadlines. If the partner had already applied ten urgent changes and only their acknowledgments were missing, verifying those ten would let the original capacity suffice.

Suppose the partner guarantees eleven completed changes per minute immediately. Reserve six for live traffic and spend five on the old work in departure order. The first 40 finish at **08:58**, all 90 at **09:08**. Confirm that the partner accepted each change. Removing an expired item from a local queue can make the graph look just as good.

Now suppose the increase takes six minutes to arrive. In the first ten minutes old work gets six lots of three and four lots of five, only **38** places. Five minutes of delay would leave exactly 40. Arrange a verified phone handoff for at least two passengers before departure, with the dispatcher recording which identities were handled. Suppress conflicting replays. If nobody can authorize that route, tell the desk whom to contact while there is still time to arrange alternatives.

## A payment queue that already says zero

A restored order shows a deposit of 100. A provider statement contains a settled refund of 30 for operation R1. The dispatch journal lists R1 twice and a separate R2 for 70 once. R2's reply was lost. The provider search returns settled payments only. Assume the full refund is authorized, the journal covers all sends and the provider guarantees one settlement per operation here.

Write down the amount proven returned, the amount safe to send again under a fresh identifier and the amount that needs an owner.

Match the provider account, currency, order, operation and amount. Two log entries for the same R1 with one verified settlement establish **30** returned. R2 may still settle, so **zero** is safe to send afresh and **70** needs investigation. Preserve the journal and request status from the provider before its evidence expires. Assign the payments lead a next check at 09:00 and a customer update even if the answer is still missing.

If the provider can settle repeated sends of R1 twice, check both attempts before treating R2 as the only uncertainty. Under the stated guarantee, a matched settlement closes R2 once. A definitive failure with no attempt left able to settle leaves 70 owed, subject to the original refund authorization. Recover it through the agreed payment procedure. An empty local queue proves neither outcome.

*Evidence.* This timetable and statement are invented. The [backlog review](../../../research/review/histories.md#recovery) tests deadlines against useful completions. [Payment histories](../../../research/knowledge/commitment.md#after-the-reply-disappears) explain why a search can leave work unresolved.

[Reliability](README.md) · [Final exercise, the desk opens in eight minutes →](../reopening.md)
