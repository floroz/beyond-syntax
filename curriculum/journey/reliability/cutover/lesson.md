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

Route the tills to the new database in a rehearsal. Both balances show 500. The job wakes up and tries to spend all 500 over its old connection. It also sends a voucher instruction directly to the issuer, even if the deduction fails. Each action succeeds unless you block it.

**You can block the old database write, the voucher instruction or both. Which would you block? Write down the two balances and the number of vouchers after each choice.**

<details>
<summary>Interactive experience · Wake the overnight voucher job</summary>

Put both balances beside an empty voucher register. Mark the new side as the till's destination. Set each refusal independently before waking the job. Follow the old connection to the instant the deduction tries to finish, then follow the separate instruction to the issuer. Each unblocked action succeeds in this local replay.

Pin the two balances and the voucher count. Change one refusal and run again from the same starting balances. Ask what the customer could now claim at the till and at the voucher counter.

</details>

Block only the deduction and both balances still show 500. The customer also has a voucher. Block only the voucher and the old balance falls to zero while the new till still offers 500. I'd require both refusals. Check for obsolete writes when they try to finish. Investigate anything already sent to the issuer. A missing reply leaves the voucher in doubt.

## What if the job reconnects?

The old program can now reach the new database. It trusts last night's figures, writes zero and asks for a voucher. You could give its queued instruction to the new program instead. That program checks for 500 available points first.

**Is that check enough?** Try a customer who already spent the points on breakfast. Then try one who already got this voucher and earned another 500 points. The queued instruction still carries the original conversion number.

<details>
<summary>Interactive experience · Try last night's instruction on today's balance</summary>

Choose a customer history and lay its receipts beside the queued instruction. Run the old program, then replay with the balance check. Show which points would be taken and each request sent to the issuer. Keep requests distinct from issued vouchers.

Add a check for a previous conversion under the same number. In one operation check both conditions, deduct 500 and record the request. If either check fails, leave the records alone. Compare with a fresh conversion on an untouched balance of 500.

</details>

The balance check protects the breakfast buyer. The second customer could lose today's earnings to yesterday's voucher. Check both the balance and whether this conversion already ran, then deduct and record the request in the same indivisible step.

Compare schedules and access grants with actual connections and completed changes. A sample of daytime till activity could miss every overnight job.

If one voucher is in doubt, you may be able to hold just that account and give its owner a time for an update. If the job could still change any balance, establish where it can act and what it already did before opening either side.

## After the first free breakfast

Start again with the job safely stopped and both balances at 500. The new database accepts the customer's live redemption. A till that recognizes a request number returns the saved receipt. Otherwise it treats the request as a fresh purchase.

**Would you still count on a 70-second return? Try a repeat of that request and a second purchase on each side.**

<details>
<summary>Interactive experience · Take the breakfast receipt back to the old till</summary>

Compare the new receipt and remaining balance with the old till's records. Preview a repeat and a fresh purchase in separate runs from that same point. Then copy just the zero balance back and try both again. Which request still gets the wrong answer? Restore the receipt too and compare.

</details>

The repeat deserves the first receipt. The second purchase should find zero points. The old till still sees 500 and has no receipt. A quick switch could buy a second breakfast with the same points. Copy back just the zero balance and the till can refuse a second purchase, but it still can't return the first receipt.

The 70-second return assumed the two sides still agreed. To rely on it now, rehearse moving the redemption, its recorded result and all later changes back under exclusive control within that time.

---

*Sources.* The [timing exercise](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) and [restart trials](../../../../research/investigations/migration.md#prove-who-can-still-act) are hypothetical. [GitLab reported overlooking scheduled work during practice](../../../../research/review/histories.md#migration). That account leaves open whether any such job could have changed data during the actual move.

[Reliability and Production Engineering](../README.md) · [Full sequence · Rollback →](../rollback/lesson.md)
