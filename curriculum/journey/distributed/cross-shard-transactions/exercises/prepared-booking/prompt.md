# Decide what Dock can do while disconnected

Generate `Exercise.tsx` next to this prompt. Read [Cross-shard transactions](../../lesson.mdx) around `id="prepared-booking"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When do independent writers need to decide together?**

## Interactive experience · Ten silent minutes at Dock

Show only Dock's durable prepare record, the hold on the stage and ten minutes of silence. Apply its chosen response to two copies of that same local view. Reveal each coordinator decision alongside Cedar's records. Mark any disagreement, or the hold still blocking another crew. Restore communication and deliver the decision to a waiting Dock. These are possible local traces with no assigned likelihoods.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
