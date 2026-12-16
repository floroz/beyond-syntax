# Check the promise across 200 baskets

Generate `Exercise.tsx` next to this prompt. Read [Service levels and monitoring](../../lesson.mdx) around `id="basket-outcomes"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Whose experience does a service target measure?**

## Interactive experience · Rebuild the morning from 200 baskets

Group the 200 first taps by outcome. Let the reader decide which groups kept the promise, which missed and which need more evidence. Show the resulting fraction alongside the shopper's screen for each group. Keep four taps on the unknown basket under one identifier. We have no timestamps for the retries.

Switch to baskets with an accepted request and move the excluded basket to a visible margin. Compare the two denominators. In each report try a timely, correct display for the missing record, then a late one. Mark the count required to reach 99% and show the unrounded fraction beside it. Undo either assumption to recover the original evidence.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
