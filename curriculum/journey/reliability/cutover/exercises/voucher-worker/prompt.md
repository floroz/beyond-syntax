# Wake the overnight voucher job

Generate `Exercise.tsx` next to this prompt. Read [Cutover](../../lesson.mdx) around `id="voucher-worker"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When is there enough time to switch writers and verify the result?**

## Interactive experience · Wake the overnight voucher job

Put both balances beside an empty voucher register. Mark the new side as the till's destination. Set each refusal independently before waking the job. Follow the old connection to the instant the deduction tries to finish, then follow the separate instruction to the issuer. Each unblocked action succeeds in this local replay.

Pin the two balances and the voucher count. Change one refusal and run again from the same starting balances. Ask what the customer could now claim at the till and at the voucher counter.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
