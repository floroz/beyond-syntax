# Check who pays after a retry

Generate `Exercise.tsx` next to this prompt. Read [Contention and deadlock](../../lesson.mdx) around `id="transfer-retry"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Can any of the waiting operations make progress?**

## Interactive experience · Cancel one transfer and examine the retry

Start at the two-arrow cycle, with customer names attached to 14 and 27. Let the reader cancel West, step through cleanup and follow the surviving transfer to its receipt. Leave West's original instruction visible with its expected owners.

Before the retry, let the reader reassign 27 to a different customer, keeping its eleven credits. Under both locks, compare the instruction with the current cards. Accepting the retry moves one credit from 27 to 14. Rejecting it leaves both balances alone. Compare receipts with and without reassignment, naming the customer who paid in each run. This is a local hypothetical extension of the pre-debit cancellation run.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
