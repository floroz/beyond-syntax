# Reconciliation

At 08:50 the ferry company's app says a passenger's surname has been corrected. The terminal still has the old spelling. Boarding staff close the passenger list at 09:00.

You have two records of what happened. What did the terminal actually accept? Which passengers still need help? Matching the records, investigating differences and settling the work that's still owed is **reconciliation**.

## Ten minutes to close the list

The terminal checks its records and confirms **90 old changes** are still missing. Each affects a different passenger. Forty must reach the terminal by 09:00. The other 50 have until 09:30.

Six new changes arrive at the start of every minute, each due by the end of that minute. The terminal can accept nine distinct changes a minute, including the time spent on retries. All take equal work, none depend on another and none are halfway done.

**Can you meet every deadline by changing the order?** If you keep up with new arrivals, how many of the 40 urgent corrections will still be missing at 09:00 even with the best schedule? Would you call the terminal for help now?

Ten minutes give you 90 completions. New arrivals need 60 of them. Even if every remaining place goes to the first sailing, **ten of its 40 changes will be missing**. Do all 40 first and at least ten new changes miss their deadlines instead.

I'd call now. At three old changes a minute the entire backlog could disappear in half an hour. For the passengers turned away at 09:00, that's small comfort. And if ten urgent corrections were actually in the terminal's records with only the replies missing, verifying them would make nine per minute enough.

## The terminal offers two more places a minute

If the extra places are available at 08:50, reserve six of the eleven for new arrivals and use five for the old changes in departure order. The first 40 finish at **08:58**. All 90 finish at **09:08**. Confirm that each change appears on the terminal's list. A local queue can shrink just as fast by discarding expired requests.

The supervisor needs six minutes to bring the extra capacity online. **How many passengers need another way to get their records corrected?**

For six minutes you get three old changes through each minute. Then you get five for four minutes. That's **6 × 3 + 4 × 5 = 38**. Five minutes of delay would have fit exactly 40. Arrange a verified phone handoff for at least **two** passengers before the list closes. Record which changes the supervisor accepted and prevent automated retries from undoing them. If nobody can authorize that handoff, tell boarding staff who needs alternatives while there's still time.

## A queue that's already empty

A sailing was cancelled. A tour operator is owed 52 replacement travel vouchers, one for each named passenger. The ferry company sends them in batches through a partner.

| Record | What it shows |
|---|---|
| Ferry company's dispatch log | Batch Gull for 18 sent twice. Batch Tern for the other 34 sent once. |
| Partner's issued-voucher report | Gull issued once to the expected 18 passengers. |
| Reply for Tern | Missing |

Assume the log covers every send, the partner issues each batch identifier at most once and its report shows only completed batches. The local queue is empty.

**How many vouchers can you prove were issued? How many can you safely request under a fresh batch name? How many need someone to follow up?**

Match the partner account, sailing, passenger list, voucher value and batch identifier. Gull establishes **18 issued**. Tern may still finish. **Zero** are safe to request afresh and **34** need investigation. Preserve the dispatch records and ask the partner for Tern's status before its records expire. Give the group travel lead a time to check again and update the tour operator even if the answer is still missing.

A matching issue report closes Tern. A definitive failure with no attempt left able to finish leaves 34 vouchers owed. Verify the authorization still stands and arrange to issue them. If the partner can issue Gull twice under the same name, investigate both sends before treating Tern as the only discrepancy.

---

*Sources.* The ferry and voucher service are fictional. The [deadline arithmetic](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) is illustrative. [GitHub reported dropping expired work](../../../research/investigations/recovery.md#can-the-backlog-finish-before-it-expires), a reason to count deliveries separately. The voucher batches adapt [a missing payment reply](../../../research/knowledge/commitment.md#after-the-reply-disappears) by analogy. The partner's guarantee is an assumption.

[Reliability and Production Engineering](README.md) · [Full sequence · Closing incident →](../reopening.md)
