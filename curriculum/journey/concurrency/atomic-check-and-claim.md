# Atomicity and locks · Can one thread grant the same hold twice?

One event loop runs one handler at a time. A handler can give up its turn while it waits. The desk needs each temporary hold to exclude competing holds in this process until release. Either eligible caller may win. No hold is released or expires during this exercise.

Ada asks for R from 10:00 to 11:00. Ben asks for R from 10:30 to 11:30. Cy asks for S from 10:00 to 11:00. Require each start to precede its end. For the same room, two such intervals overlap if each starts before the other ends. This lets one session begin exactly when another ends.

## Stop the handler after its first line

Each request runs this procedure. The eligibility service checks the customer independently of room availability. All three are eligible.

```text
if the room is busy for this interval, refuse
wait for eligibility, giving other handlers a turn
if eligible, record the hold and report success
```

Pause Ada during the wait. Let Ben and Cy run to completion. Then let Ada resume. Count the success replies for R.

A **lock** lets one participant at a time enter a protected piece of work. Suppose each handler takes the same lock for each list read and each list write, releasing it after every access. Would that change your count?

Now choose a repair. Cy must be able to finish while Ada waits. Decide whether Ben should also be able to finish and which fact Ada must trust on resuming.

## Count the replies, even if the list looks right

Ada saw R free. Ben also saw R free, finished first and got a yes. Cy got S. Ada resumed with her earlier answer and got a yes too. A store with one entry per room might now show only Ada. Ben still has his yes.

Even perfect exclusion around each individual access permits exactly the order above. The decision needs to be **atomic**. To other contenders, checking and claiming must take effect as one indivisible step.

**Let the loop own the decision.** Check eligibility first. On return, inspect current holds and add the new one if it fits, without yielding or calling back into another handler. All changes must go through this owner. Ben wins and Ada finds the conflict. I'd choose this here. Even an obviously busy room can now cost an eligibility check. An early rejection can save that work if the desk accepts it, but a preliminary “free” still needs a final check.

**Reserve the turn.** If the desk wants the first lock holder to keep priority during eligibility, use one shared lock per room. Acquire it before checking and release it on every exit after the decision. A waiting handler must suspend so the loop can still run Ada and Cy. Ada wins, Ben waits and then loses. A single lock covering every room would make Cy wait too.

## Challenge your repair

Replace Ben's start with 11:00. Both should succeed. A room lock may delay Ben needlessly. A check that refuses every second use of R would reject a legal hold. Check the replies **and** the two stored intervals.

Would one lock per start time avoid the wait? Restore Ben's 10:30 start. Ada locks 10:00, Ben locks 10:30 and both can still see an empty room before either writes. Separate processes with private room locks have the same blind spot.

*Evidence.* The times and eligibility rule are invented. [Forced interleavings](../../../research/extensions/concurrency.md#temporary-holds) test one slot per room. The [interval rule](../../../research/knowledge/authority.md#both-requests-can-be-legitimate) extends that case.

[Concurrency and Execution](README.md) · [Full sequence · a transfer needs two locks →](contention-and-deadlock.md) · [Month · day 4](../month.md#week-1--what-did-the-caller-get) · [Day 5 →](cancellation-and-cleanup.md)
