# Check whether another 90 bundles fit

Generate `Exercise.tsx` next to this prompt. Read [Closing incident · Recovery under a deadline](../../lesson.mdx) around `id="print-allowance"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What can resume now, and what still needs an owner?**

## Interactive experience · Put the proposed 90 against the order

Give the operator a strip of 120 places and the two run slips. Open the search's coverage note, then choose whether to keep Ash's places reserved. Releasing them changes the apparent allowance from 20 to 90. Ash can still print. Lay the proposed run against both possible outcomes. Extend the strip for any excess and label the run responsible. Keep “Could fit” and “Sent through gateway” as separate counts.

Replay a second Pine notice, a completed Ash or a definitive failure that rules out later printing. Update the original run by ID each time. Return to the empty search with the proposal still unsent.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
