# Handle a withdrawal during a restart

Generate `Exercise.tsx` next to this prompt. Read [Retries and idempotency](../../lesson.mdx) around `id="gift-withdrawal"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When is another attempt safe and still wanted?**

## Interactive experience · The donor calls during the restart

Start with a lost original, a saved shelter key and a withdrawal on the gift record. Let the worker send from its old queue or consult the gift record as it claims permission to dispatch. Pair the resulting statement with the amount still authorized. Leave the pantry out of this run.

Rewind the local sequence and grant dispatch just before withdrawal. Hold the outgoing slip in transit until after withdrawal, then deliver it. Keep the authorization time and debit time visible together.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
