# Check which languages the rollout has tested

Generate `Exercise.tsx` next to this prompt. Read [Staged deployment](../../lesson.mdx) around `id="signup-sample"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What does a small release tell you about a wider rollout?**

## Interactive experience · Open the first three envelopes

Start with three delivered envelopes. Open each to compare the saved language and library branch with the message and sender version. Expand the view to the first three rows of ten signups. Link each envelope to position 1 in its row. Select the Welsh preference in minute 1 to inspect which sender handled it.

Choose to expand at minute 3, hold the live sample at position 1 or send a Welsh signup through the new sender to an isolated inbox. For either live choice, follow the next Welsh signup in minute 4 to its envelope. In the test, show the letter beside its request, outside the live counts. For this invented fault the new sender always uses English and preserves the branch. Rewind locally to inspect another choice with the same arrivals.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
