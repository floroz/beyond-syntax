# Closing incident · Recovery under a deadline

At 05:52 the night editor calls. “The photo we pulled is still in the river edition. The print contractor's stopped answering. Can we publish at six?”

You run the software for a newspaper with 24 local digital editions. You're also on call for the jobs that send special print orders to a contractor. Those jobs started hanging after last night's release. They share machines with digital publishing. A teammate has yesterday's software running on a copy of the current database. All the health checks pass.

You have eight minutes. The incident, timings and contractor's terms are fictional.

## 05:52 · Decide what to stop

First, the editor shows you the offending photo. It appears in a **preview**, a file built from revision 36 of the river edition. The newsroom withdrew the photo and approved replacement text at revision 37. The current database has all approved edits. Only files built from the latest approved text and images may go live. The publishing system lets you withhold any edition independently.

The print order is for a separate, unchanged insert. The newspaper owes a sponsor **exactly 120 bundles**. Last night's release let operators split a job across several print runs. The job log is complete.

| Run | Bundles | Evidence |
|---|---:|---|
| Pine | 30 | The contractor confirms completion. |
| Ash | 70 | The instruction went out. The connection closed without a reply. |

Each instruction asks for a whole run. The contractor prints either the full quantity or nothing, at most once per run ID. It accepts different IDs independently, with no limit per order. Yesterday's program sees an order as either complete or open. For an open order, it submits the original quantity under a fresh ID. This order is open.

You can block outgoing instructions at the gateway every worker must use. You can still receive completion notices and ask about existing runs. Shutting down the operator console alone leaves queued jobs running.

**Give the editor your first answer.** Would you restore a backup, switch releases, stop everything or disable something specific? What will you let the newsroom do now? Tell the print operator what to do if a queued job appears.

### A first response

Keep the current database. A backup from before the correction could put the photo back and erase the record of Ash. Pull the stale preview from circulation. Check the revision used to build the actual publication file. The editor has found a bad preview, but we don't yet know what the app would publish.

Block new print instructions at the gateway and verify that an old queued job can't get through. Leave the incoming records and status checks running. The old program could send **another 120 bundles** even with the 30 completed bundles plainly recorded. Starting successfully tells us very little about that decision. Closing the gateway can't call back Ash.

Keep preparing the digital editions. They don't need the insert. Can the shared machines still get them ready by six?

## 05:54 · Will the files be ready?

The editor freezes the approved content. All 24 editions need a new build, including the river edition. Each build reads the approved revision, produces a file and verifies that the file matches it. This takes exactly 40 seconds with one worker and one database connection held throughout. The files are due by **05:59** for a scheduled 06:00 publication. You can start immediately. No other work enters the system.

Six of ten workers are stuck on the contractor's read-only status checks for other jobs. They hold no database connections. Four workers remain free. You can borrow more workers immediately.

**How many would you borrow?** First assume four free connections. Then try two. If the files won't all be ready, give the editor a number now.

I'd borrow **no extra workers** in either case. A worker without a connection can't start a build. Four workers with four connections can build four editions at a time. Six rounds take 240 seconds. The last files arrive at **05:58**, a minute early.

With two connections, even ten workers can only run two builds at once. The five minutes available hold seven full rounds of 40 seconds, so **14 editions** can make the cutoff. Finishing all 24 would take eight minutes. Ask the editor which ten can wait, or find more connections without displacing other required work. If the newsroom insists on a single launch, warn them now that it will slip.

## 05:56 · The search for Ash comes back empty

The operator looks up Ash on the contractor's own website. The search lists completed runs only. An instruction that hasn't appeared yet can still run. The operator proposes sending a new run for 90 bundles as soon as the gateway reopens.

**Divide the 120 into quantities you know are complete, quantities that could still print and quantities nobody has requested.** What could a new order for 90 cost? What if Ash eventually appears?

```text
120 promised = 30 complete + 70 uncertain + 20 never sent
```

If Ash runs and the extra 90 run too, the sponsor gets 190 bundles. Keep 70 set aside until the contractor can identify Ash by order, run, quantity and outcome. A repeat completion notice for Pine adds nothing.

- If Ash completed, record it once. You still owe **20**.
- If the contractor can prove Ash failed and can never run, you owe **90**.
- If Ash is still uncertain, **20** would fit either outcome. Nobody has permission to send those 20 while the gateway is closed.

A repaired program could send the 20 before Ash is resolved. It would have to count pending runs against the limit, reserve the 20 and record a new ID in one indivisible change. Otherwise two operators could each spend the same 20. Any later calculation must include that new run too.

## 05:57:20 · One more correction

Take the branch with four workers and four connections. Twenty files have finished, including the corrected river edition. The withdrawn photo is gone. The editor now wants a late sports score in that edition. It's fine to omit the score, but once approved it must appear in the published file.

Approving the score takes one worker and one connection for 40 seconds. Rebuilding the river file takes another 40 seconds and must start **after** approval. The editor can replace the old file instantly. The four unfinished editions still need their own builds. No further changes will be allowed.

Maintenance takes one connection offline just before the next builds start. **Would you accept the score?** Write down what starts now and at 05:58. Try again if maintenance takes two connections.

| Available connections | Start at 05:57:20 | Start at 05:58 | Ready at 05:58:40 |
|---|---|---|---|
| Three | Approve score and build two editions | Rebuild river and build the last two | All 24 with the score |
| Two | Build two editions | Build the last two | All 24 without the score |

Only two full rounds fit in the remaining 100 seconds. With three connections, approving in the second round would push the replacement to 05:59:20. With two connections the four unfinished files use every place. Keep the approved edition intact and put the score in a later update. The newsroom's freedom to decline the change is what makes that choice possible.

## 05:58:40 · Hand over the shift

You started with four connections, lost two to maintenance at 05:57:20 and declined the score. All 24 files are verified. Ash is still missing from search. Before reading on, give the editor a publication decision and the incoming team a handover. Who owns each outstanding job? Which evidence would let them change course?

> Publish all 24 verified files at six. The river edition excludes the withdrawn photo. The sports editor will add the score to the next update. Keep outgoing print jobs paused. The print operator will ask the contractor whether Ash ran or could still run, then update the sponsor by 06:15 even if the answer is still missing. Pine accounts for 30, Ash could add 70 and we still owe at least 20.
>
> At 06:00 the duty engineer will confirm publication, check how many of the six workers are still stuck and report available capacity to the print operator by 06:15. Keep the queue paused if it could delay the next digital update.
>
> The duty engineer will test the replacement program against this order. Try two simultaneous requests for the remaining 20, a repeated completion, a late answer for Ash and an old job waking up. Check that the program preserves the run records through unrelated edits. Before opening the gateway, verify that only the corrected program can send.

What if an intermediate release already understands split orders and passes those checks? **Would you have to wait for Ash before sending anything?**

You can reopen for the untouched 20 once the corrected release controls every path out and the operator has checked the job log again. If Ash completes while you're switching, its 70 move from uncertain to complete. Either way, the same 20 are still owed. If Ash definitively failed, a further 70 become available. Give each new run its own recorded ID.

---

*Further reading.* The [rollback comparison](../../research/knowledge/return.md), [uncertain external operations](../../research/knowledge/commitment.md#after-the-reply-disappears) and [resource schedules](../../research/knowledge/capacity.md#the-cost-of-lending-an-idle-place) support separate parts of the reasoning. The print contract and build times are assumptions for this exercise.

[Full sequence](README.md) · [Short route](month.md#week-4--operating-and-recovering-a-service)
