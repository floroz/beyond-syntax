# Closing incident · Recovery under a deadline

At 05:52 the night editor calls. “The photo we pulled is still in the river edition. The print contractor's stopped answering. Can we publish at six?”

You run the software for a newspaper with 24 local digital editions. You're also on call for the jobs that send special print orders to a contractor. Those jobs started hanging after last night's release. They share machines with digital publishing. A teammate has yesterday's software running on a copy of the current database. All the health checks pass.

Keep a shift log. After each call, write what can go ahead, what you're holding and which fact would change your mind. You have eight minutes on the newsroom clock. Take as long as you like on yours. The incident, timings and contractor's terms are fictional.

## 05:52 · Decide what to stop

The editor forwards the offending file. It's a **preview** built from revision 36 of the river edition. The newsroom withdrew the photo and approved replacement text at revision 37. The current database has all approved edits. Only files built from the latest approved text and images may go live. You can withhold any edition independently.

The print order is for a separate, unchanged insert. The newspaper owes a sponsor **exactly 120 bundles**. Last night's release let operators split a job across several print runs. Here's the complete job log.

| Run | Bundles | Evidence |
|---|---:|---|
| Pine | 30 | The contractor confirms completion. |
| Ash | 70 | The instruction went out. The connection closed without a reply. |

The contractor prints a whole run or nothing, at most once per run ID. It accepts different IDs independently, with no limit per order. Yesterday's program sees an order as either complete or open. For an open order, it submits the original quantity under a fresh ID. This order is open.

You can close the operator console or block outgoing instructions at the gateway every worker must use. Either way you can still receive completion notices and ask about existing runs. There's a job waiting in the background.

**Give your first instruction.** Which file will you pull? Would you restore a backup, switch releases or leave the current system in place? Where will you put a hold, and how will you test it before the next job wakes up?

<details>
<summary>Interactive experience · Wake the queued job</summary>

Open a shift log beside the editor's two file slots and the sponsor's order. Trace the preview to revision 36. Pulling it leaves the publication slot marked “Revision unverified”. Preview a restore from before the correction by marking later records that need checking. Leave unknown backup contents unknown.

In a rehearsal, close the console or block sends at the gateway and let yesterday's worker pick up the open order. Follow its fresh 120 to the point where it stops or leaves. If it leaves, put the new run beside Pine and Ash. Show how many bundles could arrive if the new run succeeds, both with and without Ash. Try a status inquiry on the same diagram. Ash passed the gateway. Whether the contractor received it remains unknown.

Run the shift locally in the browser, one dispatch at a time. Save the reader's instructions with the evidence available then. Keep rehearsals separate from the shift and show the editor's actual instruction when resuming. Each step leaves a readable entry the reader can revisit.

</details>

### The editor's instruction

Pull the preview and verify the actual publication file. We have evidence against one file. We still need the revision of the other. Keep the current database. A restore could put the photo back and lose our record of an instruction the contractor can still act on.

Block outgoing print instructions at the gateway. A queued job doesn't need the console. Yesterday's healthy program could order another 120 despite Pine's confirmed 30. Leave inquiries and incoming notices running.

**Back on shift**, the operator verifies that a queued send stops at the gateway. No new order went out. Ash was already beyond the hold. The newsroom can keep preparing digital files. Can it finish them in time?

## 05:54 · Will the files be ready?

The editor freezes the approved content. All 24 editions need a new build, including the river edition. Each build reads the approved revision, produces a file and verifies that the file matches it. This takes exactly 40 seconds with one worker and one database connection held throughout. Files are due by **05:59** for a scheduled **06:00** publication. Start immediately and assume no further changes for this forecast.

Six of ten workers are stuck on the contractor's read-only status checks for other jobs. They hold no database connections. Four workers remain free. You can borrow more workers immediately.

**How many workers would you borrow?** Draw one row per free connection and mark each finished file. Try four connections, then two. Tell the editor how many editions you can promise and which to delay if you run short.

<details>
<summary>Interactive experience · Fit 24 builds before 05:59</summary>

Show 24 waiting editions beside the ten workers. Keep the six occupied workers labelled with their jobs. Pair a worker and a connection for each 40-second block. Adjust the loan, switch connection counts and select an edition to see what prevents its next start. Mark the file cutoff separately from publication. Let a block cross the cutoff without counting it as ready.

Offer a second forecast with only two free workers and all four connections. Put its first seven rounds beside the two-connection forecast. Both start out delivering the same number of files. Lend each team the same number of workers and follow the first block that moves, if any.

If the files miss the cutoff, let the editor swap editions into the available places or wait for all 24. Show the last build's finish separately from the next publication time, which the editor hasn't supplied. Keep the projected finish and delayed names in a forecast dated 05:54. Looking ahead never advances the shift clock.

</details>

I'd borrow **no workers**. Four pairs finish four files every 40 seconds. Six rounds put the last file in at **05:58**, a minute early.

With two connections, even ten free workers can only run two builds at once. Five minutes hold seven full rounds and 20 seconds of an eighth. That's **14 editions** by cutoff. Finishing all 24 would take eight minutes. Ask which ten can wait. If the editor insists on a single launch, warn them now that it will slip.

What if you counted 14 finishes in a rehearsal but had **four connections and only two free workers**? This time I'd borrow two. Borrowing one gets you to 21 files. The fourth worker can use the fourth connection and finish the job.

**On shift**, four free workers and four connections started at 05:54. The river edition is among the first twenty.

## 05:56 · The search for Ash comes back empty

The operator looks up Ash on the contractor's website. The search covers completed runs only. An instruction that hasn't appeared yet can still run. The operator proposes a fresh run for 90 bundles as soon as the gateway reopens.

**Write the sponsor's update.** How many bundles are confirmed, how many could still print and how many have never been requested? Work out the final deliveries if the new 90 succeed, once with Ash and once without.

<details>
<summary>Interactive experience · Put the proposed 90 against the order</summary>

Give the operator a strip of 120 places and the two run slips. Open the search's coverage note, then choose whether to keep Ash's places reserved. Releasing them changes the apparent allowance from 20 to 90. Ash can still print. Lay the proposed run against both possible outcomes. Extend the strip for any excess and label the run responsible. Keep “Could fit” and “Sent through gateway” as separate counts.

Replay a second Pine notice, a completed Ash or a definitive failure that rules out later printing. Update the original run by ID each time. Return to the empty search with the proposal still unsent.

</details>

Pine accounts for **30 complete**, Ash for **70 uncertain**, leaving **20 untouched**. A repeated Pine notice adds nothing. The new 90 would bring the total to 120 if Ash never runs and **190** if it does. An empty search leaves both outcomes possible.

Ask the contractor to match the order, run ID and quantity. Confirmation of Ash leaves 20 owed. Proof that Ash failed and can never run frees its 70 too. Until then, 20 fit either way. The gateway remains closed. Record **zero new sends**.

## 05:57:20 · One more correction

Five rounds of four have finished. The river file matches revision 37 and the photo is gone. Harbour, Market, Hill and Park still need builds. The editor wants to add a late sports score to the river edition. You may decline. As soon as approval finishes, the river file without the score becomes ineligible.

Approval takes one worker and one connection for 40 seconds. Rebuilding the river file takes another 40 seconds and must start **after** approval. The editor can replace the file instantly. There will be no further changes.

Maintenance takes one connection offline just before the next builds start. **Would you accept the score?** Write down what starts now and at 05:58. Try again if maintenance takes two connections. Pick one schedule to hand over and name every edition you would withhold.

<details>
<summary>Interactive experience · Find room for the score</summary>

Reset each trial to the same twenty verified files. Take away one or two of the original four connections. Assign the four builds and any score work to the remaining places in each round. Show unused places. On approval, strike the existing river file from the publication list and make the replacement available to schedule.

Step to 05:58:40. Select any unfinished task to project its earliest finish against 05:59. If approval never started, defer the score and keep revision 37 eligible. If approval finished, require the replacement even when it misses the cutoff. Preserve the chosen run's missing names, score decision and eligible files for the handover. Keep the alternative schedule alongside as a rehearsal.

</details>

Only two complete rounds fit in 100 seconds. With three connections I'd approve the score alongside Harbour and Market, then rebuild river alongside Hill and Park. All 24 are ready at **05:58:40**. Save approval for the second round and the earliest replacement arrives at **05:59:20**. The previously verified river file can no longer go live.

With two connections I'd decline and build the four outstanding editions. If I spend two of those four places approving and rebuilding river, I can finish just two other builds. Choosing Harbour and Market leaves **22 eligible files** and two calls to make, one to Hill and one to Park.

## 05:58:40 · Hand over the shift

Ash is still missing from search. Nobody has checked the six stuck workers again. **Use your chosen schedule.** Give the editor a publication list and the incoming team a handover. Who owns each outstanding job? When will they report back, even if nothing changes? What evidence would let them lift each hold?

<details>
<summary>Interactive experience · Leave instructions for the next desk</summary>

Build a draft from the chosen edition list, score status, last worker check and print log. Let the reader withhold individual files and inspect why a file cannot publish. Attach an owner, next update and release condition to outstanding work. Leave unchecked facts marked with the time of the last observation.

Read the draft from the incoming desk. Advance a copy of the clock with no new evidence. Show which files the desk would publish at six, who is due to call next and any held edition or outstanding job with nobody assigned. If a build is still waiting, let it pass verification after the cutoff. Keep it off the six o'clock list and ask who will arrange its next slot. Let the reader amend the draft and replay the handover.

Put the worked handover beside the reader's draft on request. Mark where the two schedules differ. Keep the reader's instructions intact, including any decision to defer a verified edition.

</details>

### One handover · Lost two connections, declined the score

> Publish all 24 verified files at six. River excludes the withdrawn photo. The sports editor will add the score to the next update.
>
> Keep outgoing print jobs paused. The print operator will ask the contractor whether Ash ran or could still run, then update the sponsor by 06:15 even if the answer is still missing. Pine accounts for 30, Ash could add 70 and we still owe at least 20.
>
> At 06:00 the duty engineer will confirm publication, check how many of the six workers are still stuck and report available capacity to the print operator by 06:15. Keep the queue paused if it could delay the next digital update. Test the replacement program against this order before authorizing a send.

**What if you accepted the score with only two connections?** If you built Harbour and Market alongside the score work, replace the first paragraph with this one.

> Publish 22 editions at six, including River with the new score. Hold Hill and Park. The night editor will start both builds at 05:58:40 and report back at 06:00. They can finish at 05:59:20, too late for the cutoff. Check both files against the approved revisions and agree a new publication time with the desk before releasing them.

### A release that understands split orders

The duty engineer finds an intermediate release. It counts pending runs against the order limit. Two operators each ask it for the untouched 20 at the same instant.

**Try to overspend the order.** Write both operators' steps down to the moment each records a new run. Which checks would let you reopen while Ash is still unresolved?

<details>
<summary>Interactive experience · Let both operators reach for the last 20</summary>

On a copy of the shift log, pause each operator after reading the available quantity. Complete both reservations. Compare with a single indivisible operation that checks the balance, reserves the quantity and records the new run ID. Show each operator's answer and the largest possible delivery, including Pine.

With one reservation recorded, try yesterday's fresh 120 and the reserved 20 against the closed gateway. Then open it for the reserved run ID and quantity alone. Trace both attempts again. Edit an unrelated field and replay a completion notice. Inspect the gateway and saved run list after each test. Apply either late Ash outcome and read the remaining allowance. Keep rehearsed runs out of the incident log.

</details>

If both operators read 20 before either writes, both can spend it. That's up to **140 bundles** with Ash. Make the check, reservation and run record indivisible. The second operator then finds zero free. Verify the run records survive unrelated edits, duplicate notices count once and an old job can no longer bypass that decision.

Test the gateway on a copy. A blanket hold will stop both yesterday's 120 and a properly reserved 20. Can you let the 20 through while still stopping the 120?

Once every sender is controlled, capacity is safe and the operator has rechecked the live log, reserve the untouched **20** under a new recorded ID and authorize that run alone. Ash can remain unresolved. After that reservation, confirmation of Ash leaves zero free. Definitive failure frees only 70. Keep the new run on the handover until the contractor accounts for it. Permission to send still leaves the sponsor waiting for delivery.

---

*Further reading.* The [rollback comparison](../../../research/knowledge/return.md), [uncertain external operations](../../../research/knowledge/commitment.md#after-the-reply-disappears) and [resource schedules](../../../research/knowledge/capacity.md#the-cost-of-lending-an-idle-place) support separate parts of the reasoning. The print contract and build times are assumptions for this exercise.

[Full sequence](../README.md) · [Short route](../month.md#week-4--operating-and-recovering-a-service)
