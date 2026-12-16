# Rollback

A shopper returns a €30 scarf, then comes back with the €70 coat from the same order. The shop used to accept only whole orders for return. Today's software lets people bring things back one at a time.

There's a problem. Whenever the payment company is slow, today's software freezes at the till. Yesterday's version starts in seconds on the current database, opens every order and passes its health check. Putting that version back into service would be a **rollback**.

## Try it at a spare till

The old program has two rules. For a request it's seen before, it looks up the receipt and repeats the recorded answer. For a fresh request, it looks only at the original price and a box marked *Fully refunded*. If the box is empty, it offers the whole original price.

You copy two orders into a test till. Both customers are entitled to return everything. There are no other payments in progress.

| Order | Original price | Fully refunded | Payment company's records |
|---|---:|---|---|
| Boots | €100 | No | Nothing returned |
| Scarf and coat | €100 | No | €30 paid back for the scarf under request S8 |

The old till will create a fresh request for each return. Assume the payment company prevents duplicates of the same request and puts no cap on the sum of separate requests.

**What will the till offer each shopper? Would you put it back, restore yesterday's database too, or hold refunds while you fix the freeze?**

<details>
<summary>Interactive experience · Ring up the coat on yesterday's till</summary>

Show both orders in full beside a payment ledger. Switch to the fields yesterday's version reads for a fresh request. Choose an order and start the return under a new identifier. Step through the till's offer and let the simulated provider apply its duplicate check. Keep the amount under S8 visible beside any new payment.

In a separate replay, restore the shop to just before S8 and look for that payment on both sides. Reset to today's orders for a trial with a queued €100 refund on the scarf and coat under a fresh identifier. Close the counter and wake the worker. Only stopping the sender too keeps that payment from going out. Replay the provider's confirmation of S8 while both are stopped and check that the shop can still receive it.

</details>

The till offers €100 twice. On the second order the shopper could receive **€30 + €100 = €130**. The payment company has never seen this new request. Its protection for S8 won't help.

Yesterday's database might erase the shop's only copy of the scarf receipt. The shopper keeps the €30. Even a perfect copy of today's database leaves the old till reading just those same two fields.

I'd pause new refunds, stop any background workers that could still send them and keep recording results from the payment company. Independent sales can continue. Put someone in charge of the waiting returns and tell shoppers when they'll hear back.

## There's another version in the archive

Last week the team installed a version that understood partial refunds before anyone could request one. It might let you reopen sooner. Start each trial from the scarf receipt alone.

**Which trials should send money?** Cover the right column and write down the calls you'd allow the till or a background worker to make. For a repeat request, include the answer the shopper should see.

Here's the contract I'd test. Run the actual archived program against a substitute payment service that records every call.

| Try this | What you need to see |
|---|---|
| Return the coat under a new identifier | Send €70 once. After confirmation the order shows €100 refunded. |
| Request €100 under a new identifier | Refuse it. Only €70 remains. |
| Repeat S8 with identical details | Return the original result without sending money again. |
| Edit the billing address, then reload | Keep S8 and its amount. Still refuse a fresh €100. |
| Wake a delayed job asking for the full order price | Check the balance again. No older worker can skip the check. |

Also try the slow replies that froze the tills under the load you expect. If this version can handle every state the shop has created, keep it available for future releases. Verify those decisions on every till before turning on a feature that creates new kinds of records.

## The missing €70 reply

The archived till passes every trial above. Now the shop has already sent a €70 coat refund under C9. The connection closed before the answer arrived. The shopper asks again at another till.

**Would you allow a fresh request?** Write down what the shopper receives if C9 succeeds and if it fails. What can you safely send before you find out?

<details>
<summary>Interactive experience · Test the archived till with a missing reply</summary>

Begin with the confirmed scarf receipt and an unanswered C9. Keep the provider's result hidden. Choose whether the till subtracts only confirmed refunds or also reserves outstanding amounts. Request the coat again under a fresh number. If sent, that new refund succeeds in this local replay.

Reveal a late success for C9, then replay with a definitive failure. Keep the till's original decision visible. Compare the total paid with the €100 owed and identify who still needs a refund. Run the other calculation with the same two endings.

</details>

With C9 outstanding, a program that subtracts only completed refunds sees **€100 − €30 = €70** free. It could pass every trial in the table. If it sends another €70 and C9 also succeeds, the shopper receives €170. If C9 fails, that same fresh payment brings the total to €100.

Reserve the entire €70 until you know what happened to C9. That leaves zero safe to send under a fresh request. The customer may still be owed the whole €70.

## Optional · Two tills at once

Start again with just the scarf refunded. Two tills each check the balance before either records a new €70 refund. Both see €70. If both send, the total reaches **€170**. Check the balance and reserve the amount in one indivisible step before sending. The second till then sees zero available.

---

*Sources.* The shop and payment contract are fictional. The [downgrade example](../../../../research/knowledge/return.md) and [missing-reply cases](../../../../research/knowledge/commitment.md#after-the-reply-disappears) are constructed. [Stripe caps total refunds against one charge](../../../../research/extensions/distributed.md#when-the-output-is-a-refund). With that protection an excessive request could fail while the shopper still waits for the correct amount.

[Reliability and Production Engineering](../README.md) · [Full sequence · Redundancy and failover →](../failover/lesson.md) · [Route map](../../month.md#week-4--operating-and-recovering-a-service) · [Short route · Disaster recovery →](../disaster-recovery/lesson.md)
