# Compare two ways to cut demand as traffic grows

Generate `Exercise.tsx` next to this prompt. Read [Capacity planning](../../lesson.mdx) around `id="growth-savings"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How far ahead of demand do you need to act?**

## Interactive experience · Follow the same saving through four months

Start a fresh comparison at 12% with the expansion booked today and no event. Choose the lookup or scan change. Mark the 300 operations/s saved today in both forecasts, then step month by month. Draw the amount removed between the original and revised peaks. Keep the two month-four results beside the maintenance limit and show the remaining margin to two decimals.

Compute from unrounded inputs locally. Grow the lookup saving with page views and hold the scan saving fixed. Let the reader return to today and switch proposals. Ask which test they would repeat before relying on the smaller margin.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
