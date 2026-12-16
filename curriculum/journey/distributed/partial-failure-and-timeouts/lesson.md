# Partial failure and timeouts

“Shall I tap again?”

You're trying out the till you built for a Saturday market. There's one lemon cake left. The seller has boxed it up, the buyer has tapped her card for €18 and the till has spent two seconds waiting for the payment company. Now it offers a big green button marked *Try again*.

It's 11:45. The seller checks the payment company's list of completed charges. It's empty. For this sale, give the list every advantage. It includes every charge completed by the instant she looks.

The button starts a **separate** €18 payment. You could replace it with *Check this attempt*, which only looks up the original. Assume a second payment would succeed.

**Pick a button for the seller. What total can she promise the buyer?** Draw two timelines and mark the empty check on each. In one history the request never arrived. In the other it arrived and the company is still working on it. Carry your decision past the check in both histories.

<details>
<summary>Interactive experience · Behind the till at 11:45</summary>

Show one €18 attempt, two seconds elapsed, no reply and the empty list. Offer *Take another €18 payment* and *Check this attempt*. Keep the seller's view fixed above two possible journeys for the original request. Reveal them after the choice. Run the chosen action immediately. A lookup checks only completed charges for the original reference. Then finish any pending original before the second payment. Each completed charge prints its own row on the buyer's statement.

Rewind to compare the other button. Let the reader move the original completion just before the check and lose its reply. Redraw the list at the line. These are scripted possibilities in the browser, with no live payments or odds attached.

</details>

## Two seconds according to whom?

If the request never arrived, a second tap brings the total to €18. If the company was still working, it can finish the first payment just after the check. The second tap now brings the total to €36. The empty list was accurate both times.

Checking alone leaves the buyer with either €0 or €18 once the company finishes. I'd offer that check with the sale reference. It can find an existing payment. It can't collect money for a request that never reached the company.

The two-second **timeout** ends the till's wait. It sends no instruction to stop the charge. The till, the payment service and the connection between them can fail independently. That's **partial failure**. Even a successful charge can lose its reply on the way back.

Could a lost reply explain a charge completed *before* our check? The seller would have seen a row. Give the list a delay of its own and even that history fits an empty screen.

## Someone else wants the cake

The stall hands over paid orders only. It promises to follow up on every sale it starts and to return the money if the buyer withdraws before collection or the stall can't supply the cake. The buyer can come back in fifteen minutes. Holding the last box might cost a sale to the next person in line. I'd take that risk here.

> I'll keep this for you until noon. Your payment is still in doubt. Please keep this slip and hold off on tapping again. I'll have an update for you at noon.

**At noon there's still no answer. Sell the cake to the next buyer. Which parts of the first sale can you close?** Write the handover note for the next shift, then take a call at 12:01 confirming the original charge.

<details>
<summary>Interactive experience · The box and the payment slip</summary>

Reset the local sale to one unresolved attempt and a box held until noon. Put a stock ticket beside a contact slip with the sale reference and amount. Advance to noon. Let the seller release the box, assign it to the next buyer and decide whether to close the first slip or leave an owner and a next contact time.

Post the €18 charge at 12:01. Match it against the original reference even if the slip was closed. Show who will pick up the refund, or flag an unassigned debt. Keep money owed separate from a refund actually paid. Rewind to 11:45 and substitute a guaranteed final decline for the silence. Let the seller reconsider a new tap while the cake is free.

</details>

The stock hold can end at noon. I'd leave a note like “Sale 27, €18, attempt 91 still unresolved. Jo to call the buyer at 12:15.” At 12:01 the stall owes the first buyer €18. Keep the refund open until she gets her money or agrees to another remedy. Waiting fifteen minutes did nothing to cancel the request.

Save the reference, amount, permission to charge and request ID before sending anything. Keep unresolved sales through a restart and match them against the company's records. If payment arrives while the buyer still wants the cake, check and assign the last box in one operation so two sellers can't both promise it.

What would put *Try again* back on the screen? Suppose at 11:45 the company identifies the only attempt and guarantees it has finally declined and can never complete. With the box still free and the buyer still willing, I'd offer another tap. The company has ruled out the late charge that the timer left possible.

---

*Sources.* The market sale is fictional. The [three possible payment histories](../../../../research/investigations/uncertain.md#two-histories-and-a-third-possibility) are a thought experiment. A [Square seller reported an apparent second charge](../../../../research/investigations/uncertain.md#a-decision-someone-actually-faced) after checking an empty account view. The report leaves the message sequence and final settlements unknown.

[Distributed Systems](../README.md) · [Route map](../../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Full sequence and short route · Retries and idempotency →](../retries-and-idempotency/lesson.md)
