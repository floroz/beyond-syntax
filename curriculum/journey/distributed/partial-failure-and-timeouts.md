# Partial failure and timeouts · Has the customer paid?

At 08:57 Bea asks for Studio 4 from 10:00 to 11:00. The desk saves her request and gives her a receipt promising a decision. A confirmation would give her exclusive use from 10:00 up to 11:00. The desk requires a €40 deposit before it will confirm.

The clerk sends the payment request. After two seconds the terminal stops waiting. A second clerk checks the provider's list of completed payments. Nothing. Assume the list is perfectly current.

**Finish the conversation.** Bea has to catch a bus. Can she count on the room? Should she try her card again? Write the sentence you'd want the clerk to say. Then decide which record must survive when the clerk closes the terminal.

## Run the same morning three times

The desk saved Bea's reference, agreed amount, payment request identifier and permission to send before contacting the provider. It has no recorded reply. A timeout is a decision by one participant to stop waiting. The other participant has a separate clock and can still be working. This is **partial failure**. A working terminal can lose its conversation with a working provider.

| What happened out of sight | At the timeout | What the completed list can show a moment later |
|---|---|---|
| The message was lost on the way out. | No charge | Empty |
| The provider finished before the timeout. The reply was lost. | Paid | Bea's payment |
| The provider accepted the request and is still processing it. | Undecided | Empty, then a charge after the clerk looks away |

The timeout alone fits all three. The perfect lookup rules out the second history at the time of the lookup. It leaves two. A second, unrelated payment can rescue the lost request and double-charge Bea in the third history. In a system whose list lags, even the second history can look empty.

I'd tell Bea, “We have your request. The room is still unconfirmed. Please keep this reference and hold off on paying again. I'll check with payments and call you by 09:15.”

## Which promise expires at 09:15?

The desk hasn't held the room. Someone else could get it. Keep the unresolved payment linked to Bea's request in durable storage, with the payments team responsible for matching the provider's evidence and a due time for the call. At 09:15 the clerk owes an update even if the payment is unresolved. The receipt still needs a decision. If the deposit arrives while Bea still wants the booking, check and claim the room in one transaction. Refuse if another active confirmation overlaps. If Bea has withdrawn or the desk refuses, a late charge means the desk owes her a refund under this agreement. Track the refund separately until resolved.

Waiting costs Bea certainty and could cost her the room. A temporary hold would buy time at the expense of other customers. Even if that hold expired at 09:15, the provider could still finish at 09:16.

**Check the opposite answer.** Suppose the provider reports a final decline for Bea's exact request and guarantees no outstanding attempt can complete. There was only one dispatch. Now the clerk can report that this deposit failed and offer a new attempt with Bea's agreement. A deadline alone could never supply that evidence.

*Evidence.* This desk is fictional. The [payment histories](../../../research/investigations/uncertain.md#two-histories-and-a-third-possibility) are deductions. A [seller reported a second apparent charge](../../../research/investigations/uncertain.md#a-decision-someone-actually-faced), but the account cannot establish which messages or settlements occurred.

[Distributed Systems](README.md) · [Month · day 14](../month.md#week-3--work-leaves-the-process) · [Next · Day 15 · can we safely try again? →](retries-and-idempotency.md)
