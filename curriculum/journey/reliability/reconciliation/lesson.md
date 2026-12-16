# Reconciliation

A sailing was cancelled. The ferry company owes a tour operator 52 replacement travel vouchers, one for each named passenger. The local queue is empty. The tour operator is still on the phone.

## What did the partner issue?

The ferry company sends vouchers in batches through a partner. You have three records to work with.

| Record | What it shows |
|---|---|
| Ferry company's dispatch log | Batch Gull for 18 sent twice. Batch Tern for the other 34 sent once. |
| Partner's issued-voucher report | Gull issued once to the expected 18 passengers. |
| Reply for Tern | Missing |

Assume the log covers every send, the partner issues each batch identifier at most once and its report shows only completed batches. Matching the two sides, investigating differences and settling the work still owed is **reconciliation**.

**How many vouchers can you prove were issued? How many can you safely request under a fresh batch name? How many need someone to follow up?**

<details>
<summary>Interactive experience · Trace two batches back to 52 passengers</summary>

Start with a manifest of 52 names, three dispatch slips and a completed-only report. Select a slip to connect the matching partner account, sailing, passenger list, value and batch identifier. Trace both Gull sends to their evidence. Show each passenger only once in the totals for verified issuance, unresolved outcome and confirmed work still owed.

Select Tern and decide whether to prepare a fresh batch or follow up. Preview which passengers could receive two vouchers if both batches finish. Reveal one of two simulated partner answers, a matching completion or a definitive failure with no attempt still able to finish. Rewind to compare the other answer. Keep the queue empty throughout. Only the partner evidence changes the local passenger counts. Ask who will own the next check if the partner never replies.

</details>

On paper, put one mark beside each passenger whose voucher appears in the completed report. Match the partner account, sailing, passenger list, voucher value and batch identifier. Gull establishes **18 issued**. Tern may still finish. **Zero** are safe to request afresh and **34** need investigation. Preserve the dispatch records and ask the partner for Tern's status before its records expire. Give the group travel lead a time to check again and update the tour operator even if the answer is still missing.

A matching issue report closes Tern. A definitive failure with no attempt left able to finish leaves 34 vouchers owed. Verify the authorization still stands and arrange to issue them. If the partner can issue Gull twice under the same name, investigate both sends before treating Tern as the only discrepancy.

## Ten minutes to close the list

On a different sailing, at 08:50 the ferry app says a passenger's surname has been corrected. The terminal still has the old spelling. Boarding staff close the list at 09:00.

This time the terminal checks its records and confirms **90 old changes** are still missing. Each affects a different passenger. Forty must reach the terminal by 09:00. The other 50 have until 09:30.

Six new changes arrive at the start of every minute, each due by the end of that minute. The terminal can accept nine distinct changes a minute, including the time spent on retries. All take equal work, none depend on another and none are halfway done.

**Can you meet every deadline by changing the order?** If you keep up with new arrivals, how many of the 40 urgent corrections will still be missing at 09:00 even with the best schedule? Would you call the terminal for help now?

<details>
<summary>Interactive experience · Fit corrections into the last ten minutes of boarding</summary>

Draw ten one-minute columns with nine terminal acceptance slots apiece. Keep 40 urgent passengers and 50 later ones in separate lists. Add six new names at the top of each minute. Reserve places for new arrivals or move them to urgent corrections. Label late names by deadline and count only changes accepted by the terminal. Try clearing a local entry and inspect the same passenger at the terminal.

Pin a schedule that protects the new arrivals. Move enough slots to the urgent list to finish all 40 corrections. Compare who misses a deadline in each run, even if a late change eventually goes through.

</details>

For a paper schedule, draw ten columns of nine places and reserve six in every column for that minute's arrivals. Ten minutes give you 90 completions. New arrivals need 60 of them. Even if every remaining place goes to urgent corrections, **ten of the 40 will be missing**. Do all 40 first and at least ten new changes miss their deadlines instead.

I'd call now. At three old changes a minute the entire backlog could disappear in half an hour. For the passengers turned away at 09:00, that's small comfort. And if ten urgent corrections were actually in the terminal's records with only the replies missing, verifying them would make nine per minute enough.

## The terminal offers two more places a minute

If the extra places are available at 08:50, reserve six of the eleven for new arrivals and use five for the old changes in departure order. The first 40 finish at **08:58**. All 90 finish at **09:08**. Confirm that each change appears on the terminal's list. A local queue can shrink just as fast by discarding expired requests.

**What if the supervisor needs five full minutes to bring the extra places online? What if it takes six?** Keep the new arrivals on time. How many urgent passengers need another way to correct their records before the list closes?

<details>
<summary>Interactive experience · Call for help before boarding closes</summary>

Start again at 08:50 with the six new arrivals protected each minute. Place the extra capacity on the schedule immediately, after five minutes or after six. Refill the columns with urgent corrections first. Mark the last urgent passenger who fits and compare the three runs.

For any urgent names left over, arrange a phone handoff. Compare leaving a message with getting the supervisor's confirmation before 09:00. Count a separate acceptance only in the second case. Keep each confirmed passenger off the retry list.

</details>

For six minutes you get three old changes through each minute. Then you get five for four minutes. That's **6 × 3 + 4 × 5 = 38**. Five minutes of delay would have fit exactly 40. Arrange a verified phone handoff for at least **two** passengers before the list closes. Record which changes the supervisor accepted and prevent automated retries from undoing them. If nobody can authorize that handoff, tell boarding staff who needs alternatives while there's still time.

---

*Sources.* The ferry and voucher service are fictional. The [deadline arithmetic](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) is illustrative. [GitHub reported dropping expired work](../../../../research/investigations/recovery.md#can-the-backlog-finish-before-it-expires), a reason to count deliveries separately. The voucher batches adapt [a missing payment reply](../../../../research/knowledge/commitment.md#after-the-reply-disappears) by analogy. The partner's guarantee is an assumption.

[Reliability and Production Engineering](../README.md) · [Full sequence · Closing incident →](../../reopening/lesson.md)
