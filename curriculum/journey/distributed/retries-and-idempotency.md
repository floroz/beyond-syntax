# Retries and idempotency · Can a safe retry charge someone who canceled?

A deposit request times out. The worker restarts. Two €40 deposits for Bea are in the queue, one for Tuesday and one for Thursday. She wants both rooms. Tuesday's first send may have reached the provider. Thursday's hasn't left the desk.

The fictional provider accepts an **idempotency key**, an identifier for one intended operation. For 24 hours after first receipt it recognizes identical repeats in the same account, returns the saved result when complete and reports a conflict while a matching request is running. It rejects changed inputs under a retained key. Once forgotten, the same key can start fresh work.

**Design the restart.** Would you use the customer's identifier, generate a key on every send, or keep one key per intended deposit? Decide what to do two minutes after the timeout. Now put a cancellation for Tuesday at the front of the queue.

## Try to collect exactly what Bea asked for

A customer key can collapse two legitimate purchases into one if their payment details match, or provoke a conflict if they differ. A key per send makes a restarted worker look like a second buyer. I'd save two purchases with distinct keys before either can leave. Keep the account, currency, amount, reproducible request, earliest possible send and current permission with each purchase. A resumed checkout must find the same purchase even if its first reply never arrived.

With Bea still waiting for both rooms, resend Tuesday's identical request under its original key while protection is dependable. If the first request vanished, the provider starts the deposit. If it finished, the provider returns the earlier result. On a conflict, wait and check again within budget. Thursday proceeds independently. A read alone cannot collect a missing deposit.

Now suppose Tuesday's first message vanished **and Bea withdrew before recovery**. A repeat with the right key produces exactly one charge. That charge is now unwanted.

## Stop the worker between two lines

1. Read “Tuesday authorized.”
2. Send Tuesday's deposit.

Let the cancellation commit between the lines. An extra read just moves the gap. Instead, make permission to dispatch a recorded decision that competes with withdrawal in one transaction on Tuesday's purchase. If withdrawal wins, allow no new dispatch, including automatic retries. If permission wins, account for that attempt as potentially in flight even if the worker crashes. Guaranteeing that no later debit can occur would require the provider to exclude or cancel every outstanding path. Meanwhile use status checks, and follow up on any late success.

## Put a price on another attempt

The provider can handle 100 calls per second. New work needs 80. Thirty timed-out purchases each want one immediate retry. How many fit this second if every call costs the same and there is no other load?

At most **20**. Thirty would bring demand to 110. Share the retry budget across workers, include any lookups in that budget and spread deferred work over later seconds. More attempts can crowd out customers whose first calls would have succeeded.

At hour 23 a queue can take two hours to drain. Would you still enqueue a blind retry? It could arrive after protection ends. Check the remaining window at dispatch, allow for transit and stop automatic sends when timely arrival is uncertain. Hand the open case to payments for reconciliation. The local key survives longer than the promise it once bought.

*Evidence.* The numbers and provider are invented. The [restart investigation](../../../research/investigations/uncertain.md#follow-one-purchase-across-a-restart) examines a specific API where even an error can be replayed. The [withdrawal review](../../../research/review/effects.md#uncertain-effects) separates local permission from remote cancellation.

[Distributed Systems](README.md) · [Next, when can the provider stop calling? →](webhook-acknowledgments.md) · [Month · day 15](../month.md#week-3--work-leaves-the-process)
