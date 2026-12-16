# Decide what to do with waiting letters

Generate `Exercise.tsx` next to this prompt. Read [Staged deployment](../../lesson.mdx) around `id="queued-letters"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What does a small release tell you about a wider rollout?**

## Interactive experience · Stop the sender with letters still waiting

Choose to expand at minute 3 or wait for the first result. Start a fresh local queue. File each minute's new messages under its delivery minute, four rows later. Step until the alarm, then through the full stopping minute. Freeze the picture before the next delivery. Keep separate counts of scheduled, failed and waiting messages.

Pin the queue and replay the other release plan. Match the first two failures across both plans and trace any extra waiting messages back to their signup minutes. For either plan, try isolating the waiting jobs or letting them run. Follow each identifier to its failure or to the list awaiting repair.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
