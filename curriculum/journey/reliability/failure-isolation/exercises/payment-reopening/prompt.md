# Set a payment limit after one successful trial

Generate `Exercise.tsx` next to this prompt. Read [Failure isolation and circuit breakers](../../lesson.mdx) around `id="payment-reopening"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How much work can a struggling dependency safely take?**

## Interactive experience · Reopen after one successful purchase

Begin with the four unanswered calls in a separate ledger. Advance past two minutes of refusals and watch a single trial return a confirmation. Set the admission limit for the next four buyers before revealing their results. Place admitted calls together against the provider's capacity. Label the rest refused before dispatch.

Keep capacity hidden until the reader chooses. Replay that same decision at capacities of two and one beside identical trial receipts. In this local model an oversized batch stalls as a unit for two minutes. Otherwise every admitted call confirms in one. Compare confirmations, refusals and new unresolved charges, then try a different limit.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
