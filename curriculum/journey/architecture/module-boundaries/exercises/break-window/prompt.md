# Let the reader move a half hour across a saved hour

Build the `break-window` investigation for [Module boundaries and coupling](../../lesson.mdx). The reader has seen a form and importer disagree over a ten-minute break and met the earlier stretch ending at 13:46. Show exactly which minutes each implementation checks, including where two callers can still disagree after sharing a constant.

## Draw one timecard

Use a 13:00–16:00 ruler with quarter-hour ticks. Treat times as minutes on a single day for one operator. Keep 14:00–15:00 saved and fixed. Give the reader a yellow 30-minute block to drag, with the exact proposed times always visible. Start at 13:16–13:46. Allow every minute from a 13:00 start through a 15:30 start. Provide buttons for one minute earlier and later plus native slider keys. Changing a time or design recalculates both findings immediately and never saves a proposal.

Align **Form** and **Importer** below the ruler. Echo the proposal over both. Paint saved work in solid indigo and hatch the adjacent rest each caller checks. Underline the intersection with the proposal on each affected row. Keep the saved work the same length whatever happens. Name each finding in words, measure the actual overlap or break, and explain the comparison. A short break should show how much rest is missing, even if it is only a single minute.

## Compare three designs

Start with **Hours and the number 15**. Let the reader change what the callers share without moving the proposal. Animate the change in coverage. The form always checks both sides. A full 15 minutes on either side suffices.

- **Saved hours only** leaves the importer checking for overlap alone. It misses both 14-minute breaks and work starting at 15:00.
- **Hours and the number 15** makes the importer check through 15:15 but leaves the earlier side unprotected. At 13:16 the importer gives the all clear while the form sees a 14-minute break. Move back one minute for two clear results. Starting at 15:14 causes both to warn.
- **The checkBreaks result** gives both callers the same two-sided check. The module counts from the earlier finish. Both callers warn at 13:16 and 15:14, and both give the all clear at 13:15 and 15:15.

All designs detect an overlap at 14:45. Work beginning exactly at 15:00 means zero rest and no overlap. Contained work counts only its actual minutes of overlap. Verify all boundaries and a return to the original state. Keep keyboard focus, spoken results, direct dragging and reduced-motion behavior usable at 320 px and desktop. No score, mandatory steps or persistence.
