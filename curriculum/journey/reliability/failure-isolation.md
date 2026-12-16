# Failure isolation · Can the desk outlast a payment stall?

Four workers serve bookings and payments. At the start of a busy minute four deposit requests reach the pool just before two clerks ask for room lists. The provider has stopped replying. Each deposit holds a worker for two minutes before timing out. A list needs one worker for one minute and must finish in that minute. There is no other bottleneck.

You may refuse a deposit request **before** accepting it. The customer will have to come back. Once you send a payment, you must track its outcome even if the connection closes. Existing confirmed bookings can be viewed without calling the provider.

## Save the first two lists

Pick one intervention. A **circuit breaker** stops new calls after the first timeout. A **concurrency limit** lets at most two payment calls occupy workers at once and immediately turns away excess requests. Which lists finish with each choice? What does each payment customer hear?

With only the breaker, all four payments begin. No failure has returned to trip it. Both lists miss their deadlines. The four customers will need their payments checked. With the limit, two calls begin, two customers are turned away before dispatch and both clerks get their lists. Only two outcomes become uncertain.

Enforce the limit before a payment occupies a worker. If the third and fourth callers hold workers while waiting for permission, you've rebuilt the original failure. A separate payment pool has the same weakness if it can exhaust a shared pool of database connections.

## The provider comes back slowly

A breaker can still help. While open it refuses new calls. After two more minutes it admits one real payment as a trial and refuses others until the result. A failed trial restarts that wait at timeout. A successful trial restores normal admission in the next minute. Suppose the provider can now complete two payments per minute. A larger simultaneous batch makes **every** payment in that batch hang.

Predict the next minute after a successful trial when four new payments arrive. The breaker alone admits all four and causes another stall. Keeping the two-call limit admits two that finish. One success proved the provider could handle one.

Here's a [twelve-round simulation](../../../research/extensions/reliability.md#failure-isolation) with 24 list requests and 42 distinct payment requests. Number the rounds 0 through 11. Each brings two reads and four payments, except rounds 2 through 4, which bring just two payments each. Payments go first. The provider can handle zero starts until round 4, two in rounds 4–7, then four. Successful calls take one round. Oversized batches occupy workers for two rounds. Requests that cannot start are refused. Each row accounts for every payment.

| Policy | Timely lists | Refused payments | Paid | Outcome unknown |
|---|---:|---:|---:|---:|
| Limit only | 24 | 22 | 16 | 4 |
| Breaker only | 12 | 24 | 10 | 8 |
| Both | 24 | 25 | 15 | 2 |

I'd combine them if investigating ambiguous deposits is costly. Compared with the limit alone, the combination leaves two fewer cases to reconcile at the price of three more refusals and one fewer completed payment. If the desk can resolve uncertainty cheaply and people rarely return after refusal, the limit alone has a case.

## Lower the recovery rate to one

Does the combined policy still avoid renewed overload? The successful trial now consumes the provider's entire capacity. A return to two calls still fails. Increase admission gradually under observed load, reduce it again on renewed timeouts, and check list deadlines throughout. While a required deposit is uncertain, give the customer a pending status and withhold confirmation. If the hold expires first, check for overlaps and claim the room in one indivisible step after payment succeeds. A late payment may need a refund. Keep the operation reference and tell the customer when to expect an update.

*Evidence.* These are constructed schedules. [Shared worker exhaustion](../../../research/investigations/placement.md#isolation-can-justify-a-split-on-an-idle-fleet) supports the isolation mechanism. The simulated provider's abrupt overload behavior needs checking against the actual dependency.

[Reliability](README.md) · [Full sequence · release a change to a few customers →](staged-deployment.md) · [Month · day 17](../month.md#week-4--operate-the-service-people-already-depend-on) · [Day 18 →](rollback.md)
