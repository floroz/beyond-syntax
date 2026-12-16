# Move maintenance past the event

Generate `Exercise.tsx` next to this prompt. Read [Capacity planning](../../lesson.mdx) around `id="maintenance-window"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How far ahead of demand do you need to act?**

## Interactive experience · Move maintenance one evening

Open a fresh calendar at month three with the event and maintenance on the same evening. Magnify that evening and its neighbour. Choose whether to move maintenance. Leave the event spike fixed as the applicable tested limit changes on both evenings. Show each forecast’s peak beside that evening’s test and flag the maintenance completion deadline as unknown.

Use the same local growth calculation at months 3 and 3 + 1/30, multiplying only the event peak by 1.20. Zoom back out to the recurring maintenance constraint. Keep both evenings’ numbers visible for comparison and reset to the overlap.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
