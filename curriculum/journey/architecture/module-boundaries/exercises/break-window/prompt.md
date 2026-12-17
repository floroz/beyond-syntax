# Change the policy and inspect the edits

In [Module boundaries and coupling](../../lesson.mdx), the reader has seen separate copies of a break rule and an interface that returns findings. Let them find the files that must change together, miss any of those edits and see what happens on both entry paths.

Show three TypeScript excerpts, **timecard.ts**, **form.ts** and **importer.ts**. Each request starts from a 15-minute minimum, a check that only considers later entries and a form that warns. Use one saved shift and one proposed shift on the same day. No overlap, writes or concurrency. `after` says whether the proposed shift is later. `gap` is the positive break length for either order. The response example uses `short` for the presence of a finding.

Start with **Saved hours only** and **Raise 15 to 20 min**. Show all proposed edits applied. Use minus and plus lines to show replacements, keep unaffected code visible and give every affected file its own **Undo edit** or **Apply edit** button. Changes to either selector load the new proposal in full. Show the test input, both responses and the reason immediately. No score, mandatory action or saved state.

- **Raise 15 to 20 min** tests a 17-minute break before a later shift. Sharing only hours requires two edits. With **Hours and minimum** or **Shared check**, edit just the timecard module. An unchanged 15 lets the break pass.
- **Check both orders** tests a shift ending ten minutes before the saved one. Remove the condition that limits the check to later shifts. Sharing hours or a number requires two edits. Sharing the check requires one. Undoing that one makes both callers miss the short break.
- **Ask for a reason** tests a ten-minute break before a later shift. Only the form changes in all three designs. The importer always adds a warning to its report.

Expose the affected file in each button name. Keep keyboard focus on the same file when an edit is undone. Announce both results and the explanation together. Emphasize the changed code before its effect, with immediate updates under reduced motion. Check all nine combinations, partial edits, reversal, and legibility at 320 px and desktop.
