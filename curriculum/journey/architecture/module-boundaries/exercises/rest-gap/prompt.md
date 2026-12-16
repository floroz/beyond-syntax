# Check the break between two shifts

Generate `Exercise.tsx` next to this prompt. Read [Module boundaries and coupling](../../lesson.mdx) around `id="rest-gap"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which changes should require callers to edit their code?**

## Interactive experience · Fit a break on either side of the hour

Keep the saved hour fixed. Use minute buttons to shift the earlier half hour. Draw required rest as a separate band after each worked stretch. Switch between extending the saved finish alone and checking the gap whichever stretch comes first. Mark any minute where required rest runs into work.

Run the six entries independently through yesterday's importer and the chosen check. Let the reader open any pair of results, including two approvals, to compare them with the actual gap or overlap. Keep the total minutes worked separate from the rest bands. Compute with whole minutes in the browser, resetting the proposal between examples.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
