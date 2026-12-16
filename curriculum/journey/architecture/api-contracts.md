# API contracts · Can I buy my train ticket now?

Mara calls the desk about the last room. She needs it from 10:00 to 11:00. The clerk sees an empty calendar, takes her details and sends a receipt in 80 milliseconds. “Can I buy my train ticket now?” she asks.

While the clerk was typing, Jo booked the same room from 10:30 to 11:30 through self-service. Jo has a confirmation. Nobody can move either meeting to another room.

## Give the clerk an answer

You own both entry points. The calendar preview was accurate when the clerk opened it. The desk can send requests to a reviewer later today, or it can ask the same reservation operation that self-service uses for an immediate decision. Assume the operation finishes one decision before starting the next.

Write the sentence the clerk should say now. Then choose a desk policy for tomorrow. Customers like Mara need to arrange travel before hanging up. Which record must exist before a clerk can tell one of them to go ahead? What should happen if the reservation operation is unreachable?

## Follow the promise

An **API contract** tells a caller what it can rely on after an operation returns. Here a **receipt** means the request is recorded and the desk owes Mara a decision. It holds no room. A **confirmation** means she has exclusive use of the room for the booked time. A preview is an observation. It leaves everyone else free to act.

“We can’t confirm that hour because another booking overlaps it. Let’s find another time before you buy a ticket.” Deleting Jo's booking to make the latest calendar look right would leave Jo holding a broken promise.

For callers arranging travel, I'd have both paths ask `reserve(reference, room, start, end)` for a decision. It checks the current schedule and records a successful claim before reporting confirmation. Jo's claim is already there, so Mara gets a conflict. Reverse the order of those two decisions and Mara wins. If the operation is unreachable, the clerk cannot issue a fresh confirmation. Give each request a reference before sending it. If the reply is lost, check that reference. A missing result may mean the request is still running. Keep the decision open until the desk can establish the outcome.

A review desk can keep operating while that decision is unavailable, provided it can still save requests. It can issue two receipts for competing proposals. Approval must go through the reservation operation, and somebody must follow up with the loser. I'd choose that arrangement for a venue that allocates rooms after a submission deadline and whose applicants can wait.

## Test the words against the clock

A booking covers `[start, end)`. It includes its start and releases the room at its end. Assume positive durations and no cleanup time. With Jo confirmed, predict the results for three independent requests for this room.

| Requested time | What the clerk should hear |
|---|---|
| 10:00–10:30 | Confirmed. The room becomes free for Jo exactly on time. |
| 10:45–11:00 | Declined. The whole visit falls inside Jo's booking. |
| 11:30–12:00 | Confirmed. Jo has just finished. |

Two visits overlap when each starts before the other ends. Checking for identical starts would miss the middle case. A blanket refusal for the day would fail both others.

Suppose the service target is 99 of every 100 requests decided within one second. All 100 get receipts in 80 ms. Only 98 get decisions in time. Did the service meet its target? **No.** Only 98 of 100 decisions qualified. Two were late or missing. A faster receipt moves neither into the count. Now suppose all 100 decisions arrived on time but two confirmations overlap. The timing target passes and the exclusivity rule fails. That rule must hold every time.

*Evidence.* Mara, Jo and the timing target are invented. The [scheduling comparison](../../../research/investigations/conflicts.md#what-did-the-organizer-obtain) distinguishes provisional assignments from firm bookings. The [independent review](../../../research/review/effects.md#conflicting-claims) checks interval decisions. Neither establishes how long your customers can wait.

[Software Architecture and Design](README.md) · [Month · day 1](../month.md#week-1--what-did-the-caller-get) · [Next · Day 2 · the cleaners need fifteen minutes →](module-boundaries.md)
