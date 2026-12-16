# Cutover

A customer at the coffee counter wants to spend 500 loyalty points on breakfast. The till says *Points available again at 07:54*. That's the promise you made when you paused the loyalty program at 07:50.

You're switching which database can change a points balance. This handoff is called a **cutover**. The new database has every change the old one accepted. It's 07:51:50. There's one test left, and a successful test would put you back in business with more than a minute to spare.

## Do you start the test?

For this rehearsal, assume every program that can spend or award points has stopped. The test makes a private redemption and leaves no lasting changes. It can fail on the last instruction. Once it passes, assume opening the new database always works.

| Rehearsed step | Time |
|---|---:|
| Test a redemption privately | 45 seconds |
| Open the new database after a pass | 15 seconds |
| Decide to return, including time to spot any test failure | 20 seconds |
| Restore usable service on the old database after that decision | 70 seconds |

The opening times include serving the waiting customers. You must make it possible to spend points by 07:54 even if the test fails.

**Start the test now or return to the old database? Write down the latest time a customer could spend points again under each choice.**

Go back now and you're ready at 07:53:20 after 20 seconds to decide and 70 to reopen. Start the test and a pass gets you there at 07:52:50. A failure at 07:52:35 leaves you deciding until 07:52:55. Then you need 70 seconds. The till works again at **07:54:05**.

I'd give up this morning's move. Working backward from 07:54, reserve 90 seconds to recognize trouble and get back. The test has to finish by 07:52:30, so it has to **start by 07:51:45**. If a rehearsal shows you can run the same checks safely in 35 seconds, starting at 07:51:50 leaves five seconds to spare.

## The job that ran last night

Someone finds a scheduled job that converts unused points into coffee vouchers. It read balances last night and then went to sleep. The job still has a connection to the old database.

Would switching every till to the new database stop that job from spending the customer's 500 points? Try waking it three different ways in rehearsal.

1. **Leave its connection open.** If the old database still lets the transaction finish, the copy you verified can be missing a deduction.
2. **Make the old program reconnect.** Now it reaches the new database. Can it overwrite this morning's balance with last night's figure, or issue a voucher directly?
3. **Give its queued message to the new program.** Does the new program trust yesterday's amount or check today's balance and whether this conversion already ran?

Require the database to reject obsolete writes when they try to finish. Require the voucher issuer to reject obsolete instructions too. Account for work already sent. Compare schedules and access grants with actual connections and completed changes. A sample of daytime till activity could miss every overnight job.

If one voucher is in doubt, you may be able to hold just that account and give its owner a time for an update. If the job could still change any balance, neither opening time is dependable until you establish where it can act and what it already did.

## After the first free breakfast

The new database accepts the 500-point redemption. The old one still shows those points available. Does your 70-second return still work?

Only if you rehearsed moving that redemption, the result a retry should get and all later changes back under exclusive control within that time. A quick switch of the tills alone could buy a second breakfast with the same points.

---

*Sources.* The [timing exercise](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) and [restart trials](../../../research/investigations/migration.md#prove-who-can-still-act) are hypothetical. [GitLab reported overlooking scheduled work during practice](../../../research/review/histories.md#migration). That account leaves open whether any such job could have changed data during the actual move.

[Reliability and Production Engineering](README.md) · [Full sequence · Rollback →](rollback.md)
