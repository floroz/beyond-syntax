# Contention and deadlock

Two arcade kiosks have been showing *Moving credit…* for a full minute. One is moving a credit from game card 14 to card 27. The other is moving a credit the opposite way. Across the arcade, a transfer from card 42 to card 63 just went through.

Do you give the kiosks another minute?

## Recreate the freeze

Put ten credits on each card. Each card has a **lock** that only one transfer can hold at a time. A transfer takes the source card's lock first, then the destination's. Once it holds both, it subtracts a credit from the source, adds it to the destination and releases both locks. While waiting it keeps any lock it already has. There's no automatic timeout.

Run two tests. Pause the first transfer at the indicated line and let the other run as far as it can.

| Test | Moving 14 → 27 | Moving 27 → 14 |
|---|---|---|
| Pause just before the debit | Holds 14 and 27 | Waiting for 27, holds nothing |
| Pause just before asking for the second lock | Holds 14 | Holds 27, waiting for 14 |

**Release the pause in each test. Which credit moves first?** For each waiting transfer, draw an arrow to whoever can release the lock it needs.

In the first test the only arrow points to the transfer from 14. It already has everything it needs. It can move the credit and release both locks. Then the transfer from 27 can run. Both balances end up back at ten. That's **contention**. One slow transfer makes another wait.

In the second test, the transfer from 14 resumes and asks for 27. Add the return arrow.

```text
14 → 27 needs the second transfer to release card 27
27 → 14 needs the first transfer to release card 14
```

Neither transfer can get to the line that releases its lock. This is a **deadlock**. Another minute won't help. To tell the two cases apart in the arcade, record which transfer holds each lock as well as which lock each transfer wants.

## Get the kiosks moving

Suppose you can cancel the transfer from 27 while it's waiting. Its cleanup releases 27 and neither transfer has touched a balance yet. The transfer from 14 can finish. Card 14 now has **nine** credits and card 27 has **eleven**. One customer is still waiting for a transfer.

Before retrying, imagine the arcade has replaced card 27 and assigned its number to a different customer. Crediting 14 would still work. Whose credit would pay for it?

With both locks held, check that the source still belongs to the expected account, has a credit to spend and can send it to the intended destination. Reject the retry if the card has changed hands. If cancellation can happen *after* a debit, the program also needs a way to finish the matching credit or restore the original balances before releasing either lock.

## Which lock comes first?

The arcade wants transfers on unrelated cards to keep moving. Suppose every transfer takes the lower card number first. **Pause the transfer from 14 after it takes its first lock. How far can the transfer from 27 get?**

The transfer from 27 waits for 14 with empty hands. When the pause ends, the first transfer can take 27 and finish. The second can then take 14 and 27, in that order. It still debits 27.

I'd use this rule for the whole arcade. It works for longer chains too. Each successive lock in a chain of waits would have to be larger than the previous one. You can't follow increasing numbers back to the start.

For a small arcade where transfers are rare and short, one lock for all transfers could be simpler. Here a pause before debiting 14 would stall the transfer from 42 to 63 too.

**Try the nightly correction job.** It takes 42 before 14. Can an ordinary transfer still get stuck? Let a transfer from 14 to 42 take 14 while the job takes 42. Each can now wait for the other. The job needs to collect the affected card numbers, remove duplicates and take the locks in the same order too. That rule covers only the locks that follow it. It puts no upper bound on a slow operation.

---

*Sources.* The kiosks and card replacement are invented. [Controlled account transfers](../../../research/extensions/concurrency.md#transfer-waits) reproduced the waits and canceled one transfer before either debit. A [real watchdog investigation](../../../research/review/observation.md#checks--keep-the-two-separate-repairs) shows why the identity of the lock holder matters when diagnosing a possible cycle.

[Concurrency and Execution](README.md) · [Full sequence · Borrowed memory and retention →](borrowed-memory.md)
