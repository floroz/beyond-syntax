# Test a refund on yesterday’s till

Generate `Exercise.tsx` next to this prompt. Read [Rollback](../../lesson.mdx) around `id="refund-rollback"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which operations can an earlier release still perform correctly?**

## Interactive experience · Ring up the coat on yesterday's till

Show both orders in full beside a payment ledger. Switch to the fields yesterday's version reads for a fresh request. Choose an order and start the return under a new identifier. Step through the till's offer and let the simulated provider apply its duplicate check. Keep the amount under S8 visible beside any new payment.

In a separate replay, restore the shop to just before S8 and look for that payment on both sides. Reset to today's orders for a trial with a queued €100 refund on the scarf and coat under a fresh identifier. Close the counter and wake the worker. Only stopping the sender too keeps that payment from going out. Replay the provider's confirmation of S8 while both are stopped and check that the shop can still receive it.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
