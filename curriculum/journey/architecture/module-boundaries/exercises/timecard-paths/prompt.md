# Apply one rest rule to both entry paths

Generate `Exercise.tsx` next to this prompt. Read [Module boundaries and coupling](../../lesson.mdx) around `id="timecard-paths"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which changes should require callers to edit their code?**

## Interactive experience · Follow one edit through two call paths

Draw the form and spreadsheet routes down to the same saved hour. Switch between sharing a list and sharing a finding. Put an *Overlap only* label wherever code makes that decision. Select the comparison the form reaches and apply the 15-minute rule there.

Send the proposed half hour down both paths. Pause at each comparison to mark the interval it examines on the timecard, then carry its finding back to the caller. Keep the edit and both messages visible. Reset to yesterday's code to try the other design. This browser model uses a fixed timecard and makes no writes.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
