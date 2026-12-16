# Match voucher batches to 52 passengers

Generate `Exercise.tsx` next to this prompt. Read [Reconciliation](../../lesson.mdx) around `id="voucher-evidence"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which obligations remain open when records disagree?**

## Interactive experience · Trace two batches back to 52 passengers

Start with a manifest of 52 names, three dispatch slips and a completed-only report. Select a slip to connect the matching partner account, sailing, passenger list, value and batch identifier. Trace both Gull sends to their evidence. Show each passenger only once in the totals for verified issuance, unresolved outcome and confirmed work still owed.

Select Tern and decide whether to prepare a fresh batch or follow up. Preview which passengers could receive two vouchers if both batches finish. Reveal one of two simulated partner answers, a matching completion or a definitive failure with no attempt still able to finish. Rewind to compare the other answer. Keep the queue empty throughout. Only the partner evidence changes the local passenger counts. Ask who will own the next check if the partner never replies.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
