# Module boundaries and coupling

A supervisor enters a half hour of phone duty on a timecard. The form flags a missing break. She puts exactly the same hours in a spreadsheet and uploads it. All clear.

You look at the code. Both routes call the same function.

## What did they share?

The call center's timecards list the stretches an operator spent taking calls. The old check flagged overlapping stretches. This morning a new rule came in. Operators need at least **15 minutes off the phones** between stretches. Every minute worked must still appear on the timecard, including any time that triggers a warning.

The operator took calls from 14:00 to 15:00. The supervisor is adding 15:10 to 15:40. Both routes read the same saved timecard. No one else is editing it.

Consider two possible designs. A developer changed the check the form uses. The importer itself hasn't changed.

| Shared function | What the form and importer each do |
|---|---|
| `stretchesFor(operator)` returns the recorded times | Compare the new stretch with every recorded one and display any warning |
| `checkBreaks(operator, stretch)` returns any violation it finds | Display the finding in their own format |

**Which design could produce the disagreement?** Starting from the old rule, count how many checks you'd have to edit in each design to enforce the new rule everywhere. Then suppose the supervisor wants the form's *All clear* label changed to *No break issues*. How many checks need editing for that?

In the first design the form sees a ten-minute break. The importer sees two stretches that don't overlap. Both interpretations fit the same list. You need to change two checks.

In the second design the shared function reports the short break to both callers. One edit changes both answers. The label belongs in the form in either design. It takes zero changes to the check.

A **module** is a piece of code with an interface that lets other code use it. The interface determines which decisions callers still have to make. Here the first design leaves both callers responsible for the break rule. You can see the **coupling** when a single change in policy forces edits in both places.

## A test the afternoon example misses

A reviewer suggests keeping the list and sharing a constant called `BREAK_MINUTES`. Both callers can add it to the end of each saved stretch. Try that change on a timecard with just the original 14:00–15:00 entry.

**Would the check catch a new stretch ending at 13:46?** The operator starts again at 14:00.

Extending the saved entry to 15:15 does nothing for a break *before* 14:00. The earlier stretch ends at 13:46. The required break would last until 14:01. The shortcut misses a minute.

I'd put the comparison inside `checkBreaks`. Test each row below against a fresh copy of the original timecard, through both routes.

| Additional phone duty | Old check | With breaks |
|---|---|---|
| 13:15–13:45 | Clear | Clear |
| 13:16–13:46 | Clear | Flag |
| 14:45–15:15 | Flag | Flag |
| 15:00–15:30 | Clear | Flag |
| 15:14–15:44 | Clear | Flag |
| 15:15–15:45 | Clear | Clear |

Three answers change. Keep the form label in a separate test, and check that the timecard still shows a full hour ending at 15:00. Storing 15:15 as the finish would invent fifteen minutes of phone duty and invite the next check to add the break again.

## Who should act on a warning?

Suppose managers want the form to ask for a reason before saving a short break, while a bulk upload should save every row and send one report. A shared function that refuses to save would make the importer's job harder. Keep the finding common and let each caller decide what to do about it. A chart that simply draws the day's activity can still use the list.

If the policy applies to the whole week, run the check over Monday's entries too. Two stretches already recorded back to back leave no break. Flag them for review. Changing tomorrow's form can't give anyone yesterday's rest.

## Optional · Check the gap in either direction

Write a stretch as `[start, end)`. It includes the start and stops just before the end. For two positive stretches `[a, b)` and `[s, e)`, measured in minutes, either one can come first. They have enough separation when **`e + 15 ≤ a` or `b + 15 ≤ s`**. Equality gives exactly the required break. Set the required break to zero and the only remaining problem is overlap. Two stretches overlap when each starts before the other ends. That catches a stretch entirely inside another one, even when their start times differ.

---

*Sources.* The timecard is an analogy. A [local comparison of two scheduling checks](../../../research/extensions/architecture.md#module-boundaries) left three wrong approvals on the untouched route. The shared check passed both routes. An [independent calculation](../../../research/extensions/review/architecture.md#independent-checks) checked the interval rule. [Kubernetes validation](../../../research/investigations/dependencies.md#where-sharing-stops) shows real callers acting differently on the same finding.

[Software Architecture and Design](README.md) · [Full sequence · Library compatibility →](library-compatibility.md) · [Route map](../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Short route · Event loops, threads and processes →](../concurrency/execution-models.md)
