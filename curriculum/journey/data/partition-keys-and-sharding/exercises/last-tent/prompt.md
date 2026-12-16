# Route two orders for the last tent

Generate `Exercise.tsx` next to this prompt. Read [Partition keys and sharding](../../lesson.mdx) around `id="last-tent"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How would a split distribute load and affect checks across records?**

## Interactive experience · Route two orders for the last tent

Set the slips above two writers and a dispatch shelf holding one tent. Choose shop or warehouse. Draw each slip's route to the writer that can approve it, placing different shops on separate writers in the shop trial and Coast and Hill apart in the warehouse trial.

Hold messages between writers, pick which sale goes first and step through both attempts. Each writer finishes one stock check, deduction and order record together before taking another request. Reveal its remaining count and accepted IDs. Open dispatch to match committed slips to physical units, then trace a shop history lookup across both warehouses.

Reset the local model to one tent for each routing choice. Each writer makes its own decisions. There is no shared stock service in this trial.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
