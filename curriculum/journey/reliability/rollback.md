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

Restore yesterday's shop records and look for S8 on both sides. Let the reader hold new returns at the counter, stop delayed senders and continue receiving results separately. Wake a delayed full-price request to see which paths remain open. Reset to the two original orders for each comparison. The browser keeps separate shop and provider records under the fictional payment contract above.

</details>

The till offers €100 twice. On the second order the shopper could receive **€30 + €100 = €130**. The payment company has never seen this new request. Its protection for S8 won't help.

Yesterday's database might erase the shop's only copy of the scarf receipt. The shopper keeps the €30. Even a perfect copy of today's database leaves the old till reading just those same two fields.

I'd pause new refunds, stop any background workers that could still send them and keep recording results from the payment company. Independent sales can continue. Put someone in charge of the waiting returns and tell shoppers when they'll hear back.

## There's another version in the archive

Last week the team installed a version that understood partial refunds before anyone could request one. It might let you reopen sooner. Start each trial from the scarf receipt alone. Decide what should appear in the payment company's call log after a repeat of S8, an address edit, a delayed full-price job or a return of the coat.

**Would a program that subtracts every confirmed refund be safe to use?** Try it once more with a €70 coat refund already sent under C9. The connection closed before the answer arrived. How much could you send under a fresh request?

<details>
<summary>Interactive experience · Test the archived till with a missing reply</summary>

Place the shop receipt, expected behavior and simulated provider calls side by side. Pick a trial from the table below. Reload the original S8 state for each trial, then follow the candidate's read, decision and any outgoing call. For the address edit let the reader reload the order and inspect what survived.

Introduce the unanswered C9 separately. Switch the candidate's calculation between subtracting confirmed payments alone and also reserving amounts already sent. Request the coat again and let C9 finish late. Keep each request, amount, available balance and eventual payment total visible. Both candidates are scripted locally. Use the resulting differences to specify tests for the real program.

</details>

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

With C9 outstanding, a program that subtracts only completed refunds sees **€100 − €30 = €70** free. It could pass every trial in the table. If it sends another €70 and C9 also succeeds, the shopper receives €170.

Reserve the entire €70 until you know what happened to C9. That leaves zero safe to send under a fresh request. The customer may still be owed the whole €70.

## Optional · Two tills at once

Start again with just the scarf refunded. Two tills each check the balance before either records a new €70 refund. Both see €70. If both send, the total reaches **€170**. Check the balance and reserve the amount in one indivisible step before sending. The second till then sees zero available.

---

*Sources.* The shop and payment contract are fictional. The [downgrade example](../../../research/knowledge/return.md) and [missing-reply cases](../../../research/knowledge/commitment.md#after-the-reply-disappears) are constructed. [Stripe caps total refunds against one charge](../../../research/extensions/distributed.md#when-the-output-is-a-refund). With that protection an excessive request could fail while the shopper still waits for the correct amount.

[Reliability and Production Engineering](README.md) · [Full sequence · Redundancy and failover →](failover.md) · [Route map](../month.md#week-4--operating-and-recovering-a-service) · [Short route · Disaster recovery →](disaster-recovery.md)
