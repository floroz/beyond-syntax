# Compare repeated attempts with vacancy notices

Generate `Exercise.tsx` next to this prompt. Read [Backpressure and admission](../../lesson.mdx) around `id="vacancy-notices"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Who should wait when work arrives faster than it can finish?**

## Interactive experience · Watch a vacancy notice arrive

Start an independent replay at zero, with the six jobs in arrival order and a row for each second. Choose periodic attempts or free-place notices. For each tick, reveal completions, notices received, attempts and replies in order. Separate refusals from starts in the running totals and align both schedules by job ID.

Delay notices by one second. In the notice run let the reader mark a second for the check or skip it. Check after releases and notices, before attempts. Each newly discovered vacancy allows one submission. Count the check separately and ignore later notices for releases the check already covered. Compare actual vacancies with the planner’s last known count at second 4. Follow both the route and the map through their deadlines. Use the fixed local job calendar above. Keep the tick record available for stepping backwards and reset each comparison to zero.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
