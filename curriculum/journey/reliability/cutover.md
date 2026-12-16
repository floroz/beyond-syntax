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

<details>
<summary>Interactive experience · Race the 07:54 promise at the till</summary>

Fix the till's 07:54 promise at the right edge of a clock strip. Choose at 07:51:50 whether to return immediately or start the private test. Step through the selected work. For a test, unfold a pass and a failure on the last instruction as separate rows. End each row when a waiting customer can spend points. Show the finishing time and margin on either side of the promise.

Work backward by placing the return steps against 07:54, then fitting the test before them. Read off its latest start. Replay with an equally thorough 35-second test. The browser adds the fixed rehearsal durations, with no live writes during any run.

</details>

Go back now and you're ready at 07:53:20 after 20 seconds to decide and 70 to reopen. Start the test and a pass gets you there at 07:52:50. A failure at 07:52:35 leaves you deciding until 07:52:55. Then you need 70 seconds. The till works again at **07:54:05**.

I'd give up this morning's move. Working backward from 07:54, reserve 90 seconds to recognize trouble and get back. The test has to finish by 07:52:30, so it has to **start by 07:51:45**. If a rehearsal shows you can run the same checks safely in 35 seconds, starting at 07:51:50 leaves five seconds to spare.

## The job that ran last night

Before anyone acts, someone finds a scheduled job that converts unused points into coffee vouchers. It read a balance of 500 last night, went to sleep and kept a connection to the old database. Suddenly we can't promise either reopening time. The calculation assumed every writer had stopped.

**Route all tills to the new database and wake the job. Where would you check for a deduction? Where would you look for a voucher? Decide which actions you need to stop before trusting the copy.**

<details>
<summary>Interactive experience · Wake the overnight voucher job</summary>

Put two balances of 500 beside an empty voucher register. Keep the till route visible. Choose a wake-up over the surviving connection, a reconnect with last night's input or a queued instruction reaching the new program. Trace the chosen route to its attempted deduction and voucher issue, one step at a time.

On the old connection, let the database accept or reject the deduction at commit. In this trial the job also sends the voucher instruction directly, even if the deduction fails. Let the issuer honor or refuse that stale instruction independently. Keep any earlier send with a missing reply marked unknown.

On the new side, try a customer who has already spent the points, then one who has already received the voucher and earned another 500 points. A job that trusts last night's figures writes zero and requests a voucher in both cases. Compare an operation that checks for 500 available points and no previous conversion under this ID, deducts 500 and records the request in one step. If either check fails, leave both records alone.

Reset to a clean handoff without the job. Redeem 500 points live on the new side. In separate trials, preview reopening the old database for a repeat of that redemption or a fresh purchase. Compare its answers with the new receipt. Keep the earlier timing estimate withdrawn until the return has been rehearsed with these extra records.

</details>

On paper, make three columns for the old balance, new balance and voucher register. Start each trial with both balances at 500.

1. **Leave the connection open.** If the old database lets the deduction finish, write zero in its column. The new till still offers 500. Check independently whether the voucher was issued.
2. **Make the old program reconnect.** Now it can reach the new database. See what happens if the customer has already spent the points. Even a rejected deduction leaves a question if the program could send directly to the issuer.
3. **Give the queued message to the new program.** The code may be current while its input is a day old. Check the balance and whether this conversion already ran before authorizing a voucher.

Require the database to reject obsolete writes when they try to finish. Require the voucher issuer to reject obsolete instructions too. Account for work already sent. Compare schedules and access grants with actual connections and completed changes. A sample of daytime till activity could miss every overnight job.

If one voucher is in doubt, you may be able to hold just that account and give its owner a time for an update. If the job could still change any balance, establish where it can act and what it already did before opening either side.

## After the first free breakfast

Start again with the job safely stopped and both balances at 500. The new database accepts the customer's live redemption. **What should a repeat of that request return? What should happen if the customer asks for a second breakfast?**

The repeat deserves the first receipt. The second purchase should find zero points. The old till still sees 500 and has no receipt. A quick switch could buy a second breakfast with the same points.

The 70-second return assumed the two sides still agreed. To rely on it now, rehearse moving the redemption, its recorded result and all later changes back under exclusive control within that time.

---

*Sources.* The [timing exercise](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) and [restart trials](../../../research/investigations/migration.md#prove-who-can-still-act) are hypothetical. [GitLab reported overlooking scheduled work during practice](../../../research/review/histories.md#migration). That account leaves open whether any such job could have changed data during the actual move.

[Reliability and Production Engineering](README.md) · [Full sequence · Rollback →](rollback.md)
