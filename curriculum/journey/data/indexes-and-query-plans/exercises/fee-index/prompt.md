# Measure the cost of indexing fees

Generate `Exercise.tsx` next to this prompt. Read [Indexes and query plans](../../lesson.mdx) around `id="fee-index"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How much work does a query do, and is an index worth maintaining?**

## Interactive experience · Correct the fees in a second place

Open the separate covering trial with the original schedule. Switch between the two index definitions and follow one report entry. Mark where the fee comes from, then reveal that search beside the scan from the same database. Keep the report count and sum visible.

In a fresh copy, predict the change in the sum and apply the batch to IDs 10001 through 11000. Inspect bookings 10001 and 10091 before and after, showing a dash for the fee in the narrower index. Mark which of the two belongs in the report. Recalculate the report from the rows. Keep the measured read times with the original schedule. Compare the recorded numbers of changed table and index pages. Give the file-based commit timings their own comparison.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
