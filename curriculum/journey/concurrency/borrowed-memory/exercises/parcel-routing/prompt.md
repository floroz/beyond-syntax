# Trace parcel 381 through the jam

Generate `Exercise.tsx` next to this prompt. Read [Borrowed memory and retention](../../lesson.mdx) around `id="parcel-routing"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How long will a value stay valid, and what will it keep alive?**

## Interactive experience · Follow parcel 381 through the jam

Put the two printed labels above the stopped conveyor. After the first scan, let the reader look through instruction 381's four-letter window and pin a route prediction for each box. On the second scan, keep the first instruction open. Show which cells the scanner writes and which parts of each instruction change.

Start the belt. Route each parcel by reading its window at that moment and lay the result beside its printed label. Reset to an empty queue and try read-only windows. Show who can write the cells in each run. All scans and belt movements are discrete steps in a local browser model.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
