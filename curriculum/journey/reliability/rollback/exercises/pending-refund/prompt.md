# Account for a refund with no reply

Generate `Exercise.tsx` next to this prompt. Read [Rollback](../../lesson.mdx) around `id="pending-refund"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which operations can an earlier release still perform correctly?**

## Interactive experience · Test the archived till with a missing reply

Begin with the confirmed scarf receipt and an unanswered C9. Keep the provider's result hidden. Choose whether the till subtracts only confirmed refunds or also reserves outstanding amounts. Request the coat again under a fresh number. If sent, that new refund succeeds in this local replay.

Reveal a late success for C9, then replay with a definitive failure. Keep the till's original decision visible. Compare the total paid with the €100 owed and identify who still needs a refund. Run the other calculation with the same two endings.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
