# Choose a primary for the waiting requests

Generate `Exercise.tsx` next to this prompt. Read [Redundancy and failover](../../lesson.mdx) around `id="spare-capacity"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What must a standby prove before it takes over?**

## Interactive experience · Put one spare in charge of the waiting line

Start a fresh local rehearsal with matching histories through 805 and the original barred from committing. Choose a primary and which group goes first. Start with 55 repeats and add 24 newcomers each minute. Retain all unfinished work. Step a minute at a time at the chosen primary's stated rate and show remaining repeats and total waiting separately. Pin the minute the last repeat finishes and inspect who is still waiting.

Rewind to compare the other primary under the same load. In a separate trial, confirm one registration and disconnect the partner. Look up that name and attempt a different registration. Show the saved copies behind each answer. In this rehearsal a change waiting for its second save remains invisible and unconfirmed.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
