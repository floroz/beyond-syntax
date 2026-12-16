# Resolve a competing claim on the meter

Generate `Exercise.tsx` next to this prompt. Read [Transactions and isolation](../../lesson.mdx) around `id="pending-claim"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What can concurrent changes do to a rule that spans rows?**

## Interactive experience · Hold the cable while 81 decides

Replay the two early checks with the meter rule enabled. Pause on the second insert. Show 92's original view next to the database's check for a competing claim, including the unresolved span for 81. Keep each light off until its own request commits.

Choose how 81 finishes, then advance 92 through the check and its own outcome. Rewind to the pending insert and take the other branch. Model a database that waits here, with no other arrivals or timeouts. Keep the bench rule in both branches.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
