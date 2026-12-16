# Decide when recovery is complete

Generate `Exercise.tsx` next to this prompt. Read [Disaster recovery](../../lesson.mdx) around `id="recovery-clock"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which state should a restore recover, and how long will it take?**

## Interactive experience · Decide when to stop the recovery clock

Reset to the local history without the laptop save. Lay discovery, replay and validation end to end from 08:02. Select the moment to declare recovery, then step through what the architect can actually do at that point. At the end of replay, the model opens only on the private copy. Finish by opening it live under normal load, checking the roof and testing the contractor's access.

Compare the chosen time and the first verified live opening with the 15-minute limit. Separately match legitimate edits against the repaired workspace and show the gap against the five-minute allowance. Both measures use the fixed drill records above.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
