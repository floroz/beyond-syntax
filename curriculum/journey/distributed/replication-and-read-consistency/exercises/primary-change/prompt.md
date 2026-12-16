# Trace the saved profile across a primary change

Generate `Exercise.tsx` next to this prompt. Read [Replication and read consistency](../../lesson.mdx) around `id="primary-change"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which reads can a copy serve, and how fresh must it be?**

## Interactive experience · Follow York across a change of primary

Split a local copy of the log at 819. Advance West twice without receiving the York entry. Let the reader inspect West's 821 by number, then trace its predecessors back to the fork. Show the resulting city beside the original save receipt and mark the entries the two histories actually share.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
