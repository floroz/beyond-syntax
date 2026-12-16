# Contention and deadlock

Two arcade kiosks have been showing *Moving credit…* for a full minute. One is moving a credit from game card 14 to card 27. The other is moving a credit the opposite way. Across the arcade, a transfer from card 42 to card 63 just went through.

You can check the elapsed time, the card balances or the locks each kiosk holds and wants. **Which would tell you whether another minute could help?**

## Pause the same transfer twice

Start each card at ten credits. A **lock** on a card lets only one transfer at a time work on it. Each kiosk follows these steps.

1. Take the source card's lock.
2. Take the destination card's lock, keeping the first lock while waiting.
3. Subtract a credit from the source and add it to the destination.
4. Release both locks.

There's no automatic timeout. Call the transfer from 14 to 27 *East* and the reverse transfer *West*. In two fresh runs, pause East first. In one run stop it just before the debit. In the other stop it just before it asks for the second lock. Let West go as far as it can, then let the third kiosk try 42 → 63.

**Draw an arrow from each waiting kiosk to the one holding the card it needs. Label it with the card number.** Now resume East. Which arrows change? Which transfer can get to step 4?

<details>
<summary>Interactive experience · Resume the transfer at East</summary>

Open on two identical *Moving credit…* displays and a receipt at the third kiosk. Let the reader inspect clocks, balances and lock ownership in either paused run. Place each numbered lock beside its holder and keep the next line of each transfer visible. Ask the reader to connect a waiting kiosk to its blocker.

Step East once. Draw a dependency only when a kiosk actually asks for a lock someone else holds. Remove the arrow at release. Let the reader keep stepping or advance the clock alone. The local browser replay uses fixed turns and an invented clock. Reset restores ten credits per card and runs up to the chosen pause.

</details>

With East paused before the debit, West wants 27 from East. East already holds both locks. It can move a credit, release both and let West move one back. The two balances end at ten apiece. That's **contention**. A slow transfer makes another wait.

With East paused after taking just 14, West can take 27 and then has to wait for 14. There's still only one arrow. The decisive moment comes when you resume East.

```text
West  ── needs 14 ──▶  East
East  ── needs 27 ──▶  West
```

Each release now depends on the other release. That's a **deadlock**. Another minute won't help. The balances, the clock and the receipt for 42 → 63 all looked the same at the two pauses. Record who holds each lock and who has actually requested it.

## Get the customers moving

Start at the two-arrow cycle. Cancel West before either kiosk has touched a balance. Its cleanup releases any locks it holds. **Which lock can East take now?** Finish East and write down both balances.

Now reassign card 27 to a new customer, leaving the credits on it. Replay West's original instruction on paper. Would the final balances tell you whether the right customer paid? What would you verify before approving a retry?

<details>
<summary>Interactive experience · Cancel one transfer and examine the retry</summary>

Start at the two-arrow cycle, with customer names attached to 14 and 27. Let the reader cancel West, step through cleanup and follow the surviving transfer to its receipt. Leave West's original instruction visible with its expected owners.

Before the retry, let the reader reassign 27 to a different customer, keeping its eleven credits. Under both locks, compare the instruction with the current cards. Accepting the retry moves one credit from 27 to 14. Rejecting it leaves both balances alone. Compare receipts with and without reassignment, naming the customer who paid in each run. This is a local hypothetical extension of the pre-debit cancellation run.

</details>

West releases 27. East takes it and finishes with **nine on 14 and eleven on 27**. Retrying West brings both cards back to ten, exactly as if both transfers had gone through on the first try. This time the new owner of 27 paid for someone else's transfer.

Before retrying, hold both locks and check that the source still belongs to the expected account, has a credit to spend and can send it to the intended destination. Reject the retry if the card changed hands. Cancellation after a debit would also require finishing the matching credit or restoring the balances before releasing either lock.

## Keep the third kiosk open

The arcade wants transfers on unrelated cards to keep moving. Try one lock for the whole arcade, then try taking the lower card number first on every transfer. Keep the debit direction on each customer's instruction.

**Pause East after its first lock. What can West and the third kiosk do now?** Then try an ordinary transfer from 14 to 42 alongside a nightly correction that takes 42 before 14. Give each its first lock. Can both finish?

<details>
<summary>Interactive experience · Change the order of the locks</summary>

Pin the debit and credit instructions above the kiosks. Start with all locks free. Choose one arcade lock or a lock per card in number order. Pause East as soon as it takes its first lock. Let West and the third kiosk each run as far as they can. Check who holds what and whether the third receipt prints before East resumes.

Reset to a fresh pair for the nightly job. Alternate requests, then let the reader reorder the correction's locks and replay. Use the same browser rules for ownership and wait arrows in every run.

</details>

One lock for the whole arcade is simple, but the pause stalls 42 → 63 too. With the lower number first, West waits for 14 empty-handed. East can take 27 and finish. West then takes 14 and 27 in that order and still debits **27**. The third kiosk can run throughout.

I'd use the lower-number rule across the arcade. In a cycle, each successive card requested would have to be larger than the last, all the way back to the first. That's impossible.

The nightly job breaks the proof. It can hold 42 while waiting for 14, which the ordinary transfer holds while waiting for 42. Every path has to collect the affected card numbers, remove duplicates and take those locks in the same order. Even then, the rule puts no upper bound on how long a slow holder can keep someone waiting.

---

*Sources.* The kiosks and card replacement are invented. [Controlled account transfers](../../../../research/extensions/concurrency.md#transfer-waits) reproduced the waits and canceled one transfer before either debit. A [real watchdog investigation](../../../../research/review/observation.md#checks--keep-the-two-separate-repairs) shows why the identity of the lock holder matters when diagnosing a possible cycle.

[Concurrency and Execution](../README.md) · [Full sequence · Borrowed memory and retention →](../borrowed-memory/lesson.md)
