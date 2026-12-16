# Divide 24 connections among the machines

Generate `Exercise.tsx` next to this prompt. Read [Vertical and horizontal scaling](../../lesson.mdx) around `id="connection-budget"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When would a larger machine help more than additional machines?**

## Interactive experience · Divide 24 connections among the machines

Lay four pools beside a strip of 24 places. Begin at eight per pool. Set a common cap from one to eight and add or remove a fifth machine during rollout. Show claims beyond the strip as possible contention. Actual use during rollout is unknown.

For the four steady machines, switch the hold among 50, 200 and 300 ms. Compare the average connection time needed for 25 readings per second with the time each pool can supply. Allow holds to cross second boundaries. Divide the smaller of 24 and the four pools’ combined cap by the hold in seconds. Limit that rate to 120/s for the other stages and compare it with perfect sharing of all 24. Calculate locally and reset to four pools of eight at 50 ms.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
