# Test an old conversion against today’s balance

Generate `Exercise.tsx` next to this prompt. Read [Cutover](../../lesson.mdx) around `id="conversion-checks"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When is there enough time to switch writers and verify the result?**

## Interactive experience · Try last night's instruction on today's balance

Choose a customer history and lay its receipts beside the queued instruction. Run the old program, then replay with the balance check. Show which points would be taken and each request sent to the issuer. Keep requests distinct from issued vouchers.

Add a check for a previous conversion under the same number. In one operation check both conditions, deduct 500 and record the request. If either check fails, leave the records alone. Compare with a fresh conversion on an untouched balance of 500.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
