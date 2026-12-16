# Trace the work behind a late order

Generate `Exercise.tsx` next to this prompt. Read [Partition keys and sharding](../../lesson.mdx) around `id="late-order"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How would a split distribute load and affect checks across records?**

## Interactive experience · Trace the work behind a late order

Choose a finding and start with one writer. Trace a stock report and one sale each at Coast and Hill. Narrowing the report keeps it on the writer. Moving Hill to a second writer sends Hill's sale there. Retiring finished history leaves both sales on the original writer.

Route the report to a copy, then let the copy fall too far behind and repeat the report on the writer. In a separate history trial, hold the last tent from 23:30 to 00:30. At midnight retire all of yesterday's records or only finished ones. Try selling the tent at 00:15. Search today's records alone or all remaining records. Show which holds survive and which the search sees. Approve the sale only if the check finds no live hold. Reset between trials. Trace these requests locally without predicting how long they take.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
