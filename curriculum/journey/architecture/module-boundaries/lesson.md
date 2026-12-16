# Module boundaries and coupling

A supervisor adds half an hour of phone duty to a timecard. The form flags a missing break. She uploads exactly the same hours in a spreadsheet. *All clear.*

Both routes call the same function. How could a change to the break rule reach only one of them?

## Where does the comparison happen?

The timecard has one saved stretch of calls, 14:00–15:00. The supervisor wants to add 15:10–15:40. No one else is editing the card.

Yesterday the call center only flagged overlapping stretches. One stretch could start the minute another ended. Today operators need **at least 15 minutes off the phones** between stretches. Every minute worked must still appear on the timecard, even when it triggers a warning.

Consider two ways to organize the code.

- Both callers ask `stretchesFor(operator)` for the recorded times. Each compares the proposed stretch with the list.
- Both callers ask `checkBreaks(operator, stretch)` for a finding. Each displays it in its own format.

**Pick a design and change only the comparison the form uses.** Follow the new stretch through the form and the importer. Which design can reproduce the supervisor's two answers? Count how many comparisons you'd need to edit to bring both routes up to date.

<details>
<summary>Interactive experience · Follow one edit through two call paths</summary>

Draw the form and spreadsheet routes down to the same saved hour. Switch between sharing a list and sharing a finding. Put an *Overlap only* label wherever code makes that decision. Select the comparison the form reaches and apply the 15-minute rule there.

Send the proposed half hour down both paths. Pause at each comparison to mark the interval it examines on the timecard, then carry its finding back to the caller. Keep the edit and both messages visible. Reset to yesterday's code to try the other design. This browser model uses a fixed timecard and makes no writes.

</details>

The two stretches leave **ten minutes** free. That's a short break, and there's no overlap. With a shared list, the form can report the first fact while the untouched importer reports the second. It takes two edits to change the policy everywhere. With a shared finding, both paths pass through the same comparison. One edit changes both answers.

A **module** is a piece of code with an interface other code can use. The interface determines which decisions callers still have to make. The list leaves each caller responsible for the break rule. You can see the **coupling** when one policy change forces both callers to change.

Try a different request. The supervisor wants *All clear* changed to *No break issues* on the form. In either design you can edit the form's label and leave every comparison alone.

## How much does a shared number buy?

A reviewer suggests keeping the list and sharing a constant called `BREAK_MINUTES`. Set it to 15. When checking for overlap, treat the saved stretch as if it ended at 15:15.

**Try an earlier stretch ending at 13:45, then move it one minute later.** Where should the operator's rest end? For each entry below, mark the actual gap or overlap on a fresh copy of the 14:00–15:00 card. Which entries would the old importer approve by mistake? Can you find one the shortcut would approve too?

| Before the saved hour | During or touching it | After it |
|---|---|---|
| 13:15–13:45 | 14:45–15:15 | 15:14–15:44 |
| 13:16–13:46 | 15:00–15:30 | 15:15–15:45 |

<details>
<summary>Interactive experience · Fit a break on either side of the hour</summary>

Keep the saved hour fixed. Use minute buttons to shift the earlier half hour. Draw required rest as a separate band after each worked stretch. Switch between extending the saved finish alone and checking the gap whichever stretch comes first. Mark any minute where required rest runs into work.

Run the six entries independently through yesterday's importer and the chosen check. Let the reader open any pair of results, including two approvals, to compare them with the actual gap or overlap. Keep the total minutes worked separate from the rest bands. Compute with whole minutes in the browser, resetting the proposal between examples.

</details>

At 13:45 the operator has exactly enough time. At 13:46 the required rest runs until **14:01**. Extending the saved finish to 15:15 can't catch that missing minute before 14:00. Both callers can agree on the number and still apply it on the wrong side.

Yesterday's importer flags only the overlap at 14:45. It gives **three false approvals** under today's rule. The stretches ending at 13:46 and starting at 15:14 each leave 14 minutes. The one starting at 15:00 leaves none. The other two give exactly 15 minutes.

I'd put the comparison inside `checkBreaks` and run all six cases through both routes. I'd also check that the saved hour still ends at 15:00. Writing 15:15 into the timecard would invent fifteen minutes of phone duty and invite the next check to add the break again.

## Who should act on a warning?

The form now needs a reason before it saves a short break. A bulk upload must save every row and send one report. **What should each caller do with the ten-minute gap at 15:10?**

Let the form pause for a reason and the importer save the row and include it in the report. A shared check can give both callers the same finding. An unconditional refusal inside that check would break the upload. A chart that simply draws the day's activity can still use the list.

If the policy applies to the whole week, run the check over Monday's entries too. Two stretches already recorded back to back leave no break. Flag them for review. Changing tomorrow's form can't give anyone yesterday's rest.

## Optional · Check the gap in either direction

Write a stretch as `[start, end)`. It includes the start and stops just before the end. For two positive stretches `[a, b)` and `[s, e)`, measured in minutes, either one can come first. They have enough separation when **`e + 15 ≤ a` or `b + 15 ≤ s`**. Equality gives exactly the required break. Set the required break to zero and the only remaining problem is overlap. Two stretches overlap when each starts before the other ends. That catches a stretch entirely inside another one, even when their start times differ.

---

*Sources.* The timecard is an analogy. A [local comparison of two scheduling checks](../../../../research/extensions/architecture.md#module-boundaries) left three wrong approvals on the untouched route. The shared check passed both routes. An [independent calculation](../../../../research/extensions/review/architecture.md#independent-checks) checked the interval rule. [Kubernetes validation](../../../../research/investigations/dependencies.md#where-sharing-stops) shows real callers acting differently on the same finding.

[Software Architecture and Design](../README.md) · [Full sequence · Library compatibility →](../library-compatibility/lesson.md) · [Route map](../../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Short route · Event loops, threads and processes →](../../concurrency/execution-models/lesson.md)
