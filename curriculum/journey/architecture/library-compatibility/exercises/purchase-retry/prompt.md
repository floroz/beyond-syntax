# Decide when to retry a purchase

Generate `Exercise.tsx` next to this prompt. Read [Library compatibility](../../lesson.mdx) around `id="purchase-retry"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How can an upgrade change behavior without changing a call site?**

## Interactive experience · Lose the reply after the sale

Start each trial with empty ledgers. Swap the handlers and replay the garbled success. Then cut the return path just after the first issuance. Follow the surviving evidence to the handler that acts. Keep the supplier's record visible even when checkout receives nothing.

Give the caller control of retries after either error. Lose the first price reply too. Choose *Try once more* or *Hold for investigation* separately for prices and purchases. Finally enable a supplier guarantee that repeats of the same purchase reference return the original card. Retry with that reference and compare request and issuance counts. Use fixed responses in the browser, with a readable second reply and no card issuance for a price lookup.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
