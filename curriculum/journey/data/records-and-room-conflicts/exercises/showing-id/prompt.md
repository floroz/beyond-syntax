# Move just the morning showing

Generate `Exercise.tsx` next to this prompt. Read [Tables, keys and constraints](../../lesson.mdx) around `id="showing-id"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What does one row represent, and which combinations are valid?**

## Interactive experience · Move the morning offer into the window

Draw a strip of Monday's hours for each screen beside the three rows. Selecting a showing links its row and its block of time. Choose the offer text or the ID as the only search condition. Preview the matched IDs, then apply the move to Window, keeping the hours fixed. Show both the rows matched and the rows whose screen actually changed. Undo and compare the other choice.

Keep the two schedules visible even when the final pictures look identical. Apply the £2 edit with each search and compare the two afternoon signs. The browser edits local copies of the three rows.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
