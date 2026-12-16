# Redundancy and failover

A developer has just registered `acorn` as her team's name on a package registry. The confirmation is in her inbox. A colleague tries to publish `acorn/parser` and gets a suggestion to register `acorn`. The registry thinks the name is free.

A network link just failed. The site can't reach the main database that assigns names to teams. Two of the three computers that choose a replacement agree the job should move to a different building. The ownership records travel separately to two spare databases there.

Keeping extra copies gives you **redundancy**. Putting one of those copies in charge when the original fails is **failover**. Only the team that owns a name may publish packages under it. Would you let either copy make that decision yet?

## Find the registration

The name `acorn` was free through change 804. At 805 the original database assigned it to the developer's team. Both spares follow that same numbered history so far. A spare saves a change to disk before it applies the change to the records a lookup can see.

| Spare | Saved to disk through | Visible to lookups through | Changes per minute with normal lookups running |
|---|---:|---:|---:|
| North | 805 | 803 | 18 |
| South | 804 | 804 | 35 |

The registry expects 24 ownership changes a minute. Every new change must survive the loss of either remaining machine. You can't yet tell whether the original database is still accepting changes from people who can reach it. Owners can transfer a name to another team.

**Can you let the developer's team publish, offer the name to someone else, or only report what the email proves?** Decide what each spare might get wrong.

<details>
<summary>Interactive experience · Follow registration 805 from disk to lookup</summary>

Leave the two votes for a building above the records they never inspected. Draw a saved and a queryable history for each spare, aligned by change number. In this example the name is free through 804. Choose a spare and preview a publication by the developer's team or a registration by a rival. Show the lookup behind that decision beside the receipt. Leave both histories unchanged.

Step North through changes 804 and 805 and ask again. Uncover two possible endings on the unreachable original, one stopping at 805 and another with a later transfer. Keep the receipt and both spares identical across these local alternatives. Mark the transfer as a hypothetical event. Let the reader hold the request under its original identifier.

</details>

South can handle the traffic and has no record of the registration. North has the record, yet a lookup can still show the name as free. Even after North applies 805, the original database could have accepted a later transfer. The vote that chose a building never examined a single registration.

I'd confirm that the team got the name at 805. Hold registrations, transfers and publication until you can establish current ownership. Keep repeat requests under their original identifiers and check their recorded outcomes. People will try again while you're investigating.

## Now you have the last change

The storage team proves the original database can no longer accept changes, even over existing connections. Its complete history ends at 805. Both spares have now applied every change through 805 and their ownership records match that history.

Either spare can take sole control and wait for its partner to save each new change to disk before confirming. The rates above are what each can handle **when in charge**, including that wait.

There are 55 repeat requests waiting. Each costs as much as a new change. **Which spare would you put in charge? Serve the 24 newcomers each minute first, then try repeats first. When does the last repeat finish? When does the whole line clear?**

<details>
<summary>Interactive experience · Put one spare in charge of the waiting line</summary>

Start a fresh local rehearsal with matching histories through 805 and the original barred from committing. Choose a primary and which group goes first. Start with 55 repeats and add 24 newcomers each minute. Retain all unfinished work. Step a minute at a time at the chosen primary's stated rate and show remaining repeats and total waiting separately. Pin the minute the last repeat finishes and inspect who is still waiting.

Rewind to compare the other primary under the same load. In a separate trial, confirm one registration and disconnect the partner. Look up that name and attempt a different registration. Show the saved copies behind each answer. In this rehearsal a change waiting for its second save remains invisible and unconfirmed.

</details>

Choose South. At steady rates, serving new requests first leaves **35 − 24 = 11** places a minute for repeats. The last of the 55 finishes in five minutes. Serve repeats first and they finish within two minutes while newcomers wait. The whole line still takes five minutes to clear.

North falls six changes further behind every minute. The whole line grows from 55 to 61 after a minute and 85 after five. Give newcomers priority and the repeats wait forever. Give repeats priority and the last one finishes in minute four, with **79 newcomers** still waiting at the end of that minute.

Use South for ownership checks while North is still applying new changes. Register a test name, transfer it and try publishing as both teams through every route developers use. Only the new owner should succeed after the transfer. Measure actual waits. If the second machine fails, keep verified lookups going while withholding new confirmations that require two durable copies.

## Optional · Two owners turn up

Change the history. During the split the original and South each assigned `acorn` to a different team. South has the higher final change number. You've verified every other name and all the operating checks above pass. The registry treats everything before the first slash as the exact team name.

**Can anyone publish `acorn/parser`, `acorn/tools` or `acorn-labs/parser`?** Each publisher can prove membership of the team that applied for the name.

Draw the two claims side by side and underline everything before the first slash in each package. Preserve both histories from their last shared change and keep both confirmations visible. A rule allowing one owner per name might discard a team's evidence. A higher number on one history tells you nothing about which claim to honor. Give the registry operator both records and check what each team already published.

Hold both packages under `acorn` until the dispute is settled. The verified owner of `acorn-labs` can publish independently. Change one rule and try again. If teams can also claim shorter names as aliases, check that `acorn-labs` doesn't publish under `acorn` too.

---

*Sources.* The [GitHub incident analysis](../../../../research/review/histories.md#recovery) describes a real leadership decision with application changes still missing. The registry, competing claims and [queue calculation](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) are illustrative. The [conditions for reopening](../../../../research/investigations/recovery.md#what-can-reopen-while-the-dispute-remains) explain the checks used here.

[Reliability and Production Engineering](../README.md) · [Full sequence · Disaster recovery →](../disaster-recovery/lesson.md)
