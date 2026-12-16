# Rollback · Can yesterday's release refund 100?

The new release supports partial refunds. It also hangs when the payment provider is slow. The previous release starts in seconds on the current database, reads every order and passes its health check. The desk wants it back before the next cancellation.

Try the old program on two deposits in an isolated rehearsal. Both began at 100. Neither carries a “fully refunded” marker. Deposit A has no payments back. Deposit B has a provider receipt for a settled refund of 30 under operation R1. Assume no other attempts and that the full unused balance may be returned on request.

Yesterday's program looks up receipts when it recognizes a repeated operation. On a fresh request it checks only the marker and original amount.

**Choose the fallback.** Restore yesterday's database, run yesterday's program on today's database, or leave refunds on hold while fixing the current release. Write what the old program will offer for each deposit when the desk requests 100 under a new identifier.

## The receipt that changes nothing

Yesterday's program sees the same inputs for both fresh decisions. It offers 100 twice. On B that would bring the total returned to **130**. The provider may recognize a repeat of R1, but the desk just created a different request. Assume the provider enforces no independent cap here.

Restoring yesterday's data can hide R1 altogether. The provider will still have paid 30. Even a perfect copy of today's records cannot make the old program consult them on the new path.

Hold new sends, preserve incoming results and isolate workers that might still dispatch. Continue independent desk work where you can. The price is real. People owed money now have to wait. Give the payments lead a list of held requests and a time to update those customers.

## Audition a third release

A teammate kept a version that understands partial amounts but never offered partial refunds to customers. Which of these trials would you insist on before using it?

| Trial on B, each starting from the same state | Required behavior |
|---|---|
| Ask for 100 under R2 | Reject it. At most 70 remains. |
| Repeat R1 with identical details | Return the recorded result without another payment. |
| Edit the billing address, then reload | Keep R1 and its amount. A fresh request for 100 must still fail. |
| Deliver a delayed job requesting the full original deposit | Recheck the balance before sending. No obsolete worker can bypass that check. |

Run all four against the actual candidate, with a recording substitute for the provider. Exercise slow replies under the desk's expected load too. If those trials pass and the candidate covers every reachable state, returning to it can restore service sooner. Keep that version available and verify its refund decisions everywhere before enabling partial writes. A reader can preserve R1 and still authorize 100.

## A harder case

The remaining 70 was already sent under R3. Its reply is missing. How much may a fresh request spend now?

Reserve the full 70 until R3 is resolved. Zero is safely available for a new send. The customer may still be owed 70. A fallback that simply subtracts settled amounts could pass the first four trials and fail this one.

Reset B to just R1. Let two workers each check the balance before either records a new refund of 70. Both see 70 available. Paying both would return 170 in total. Require each worker to check the remaining balance and reserve its amount in one indivisible step before sending. The second worker must see zero.

*Evidence.* The releases and the uncapped provider are fictional. [Stripe limits total refunds on one charge](../../../research/extensions/distributed.md#when-the-output-is-a-refund). With that limit the bad request can fail at the provider while the customer still awaits the correct refund. See [the downgrade comparison](../../../research/knowledge/return.md) and [what a missing payment reply permits](../../../research/knowledge/commitment.md#after-the-reply-disappears).

[Reliability](README.md) · [Full sequence · the writer goes silent →](failover.md) · [Month · day 18](../month.md#week-4--operate-the-service-people-already-depend-on) · [Day 19 →](disaster-recovery.md)
