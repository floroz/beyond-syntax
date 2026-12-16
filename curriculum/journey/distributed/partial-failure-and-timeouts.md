# Partial failure and timeouts

“Shall I tap again?”

You're trying out the till you built for a Saturday market. There's one lemon cake left. The seller has boxed it up, the buyer has tapped her card for €18 and the till has spent two seconds waiting for the payment company. Now it offers a big green button marked *Try again*.

The button starts a separate €18 payment. The seller opens the payment company's list of completed charges. It's empty. Give that list every advantage. It's perfectly up to date at the instant she looks.

**Would you leave the button enabled?** Try to tell a story in which the buyer taps again, both payments go through and the list was right all along.

## Two seconds according to whom?

The till sets a **timeout**. At two seconds it stops waiting for an answer. The company processing the payment can carry on. Even when both machines work, a message between them can go missing. One part of the system can fail while the rest keeps going. That's **partial failure**.

Run the sale three times. Each time the till reaches its deadline without an answer.

| Where the first payment got to | What the seller sees when she checks |
|---|---|
| The request disappeared on the way out. | An empty list |
| The company charged €18 before the deadline. The reply disappeared on the way back. | One charge |
| The company took the request and is still working on it. | An empty list |

The check rules out the middle row. In the last row the first payment could finish just as the seller turns the screen back to the buyer. A second tap can bring the total to €36. If the list itself takes time to catch up, even the middle row could look empty.

I'd replace the button with *Check payment* and show the original sale reference. A check can find a payment. It can't collect €18 if the first request never arrived.

## Someone else wants the cake

The stall only hands over paid orders. It promises to follow up on every sale it starts and to return the money if the buyer withdraws before collection or the stall can't supply the cake. It's 11:45. The buyer can come back in fifteen minutes.

**Would you keep the box under the counter or sell it to the next buyer?** Holding it buys fifteen minutes to investigate and might cost a sale to the next person in line. I'd take that risk here.

> I'll keep this for you until noon. Your payment is still in doubt. Please keep this slip and hold off on tapping again. I'll have an update for you at noon.

**At noon the seller still has no answer. She releases the cake and sells it to someone else. What can she close on the till?**

The hold can end. The payment still needs an answer. If the charge arrives at 12:01, the stall owes the first buyer €18. It owes the same if she changed her mind while waiting. If she still wants the cake and it's available when payment comes through, the till must check and assign that last box in one operation so two sellers can't both promise it.

I'd save the sale reference, amount, permission to charge and payment request ID before sending anything. Keep unresolved sales through a restart, with an owner and a time to contact the buyer. Match the company's records against each open sale. Track any refund separately until the buyer gets her money or agrees to another remedy. The noon update can be as simple as arranging the next call.

Go back to 11:45. This time the company identifies the only request the till sent, reports a final decline and guarantees it can never complete. **Would you put the green button back?**

If the cake is still available and the buyer still wants it, I'd offer another tap. That's evidence the timer couldn't give us.

---

*Sources.* The market sale is fictional. The [three possible payment histories](../../../research/investigations/uncertain.md#two-histories-and-a-third-possibility) are a thought experiment. A [Square seller reported an apparent second charge](../../../research/investigations/uncertain.md#a-decision-someone-actually-faced) after checking an empty account view. The report leaves the message sequence and final settlements unknown.

[Distributed Systems](README.md) · [Route map](../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Full sequence and short route · Retries and idempotency →](retries-and-idempotency.md)
