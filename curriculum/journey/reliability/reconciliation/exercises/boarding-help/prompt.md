# Decide when to call for help at boarding

Generate `Exercise.tsx` next to this prompt. Read [Reconciliation](../../lesson.mdx) around `id="boarding-help"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which obligations remain open when records disagree?**

## Interactive experience · Call for help before boarding closes

Start again at 08:50 with the six new arrivals protected each minute. Place the extra capacity on the schedule immediately, after five minutes or after six. Refill the columns with urgent corrections first. Mark the last urgent passenger who fits and compare the three runs.

For any urgent names left over, arrange a phone handoff. Compare leaving a message with getting the supervisor's confirmation before 09:00. Count a separate acceptance only in the second case. Keep each confirmed passenger off the retry list.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
