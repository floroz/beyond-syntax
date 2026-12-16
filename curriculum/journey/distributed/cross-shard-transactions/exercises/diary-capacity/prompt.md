# Measure spare capacity for the shared diary

Generate `Exercise.tsx` next to this prompt. Read [Cross-shard transactions](../../lesson.mdx) around `id="diary-capacity"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When do independent writers need to decide together?**

## Interactive experience · How much can the shared diary cost?

Start two 100-unit bars with the report's 12 units already on each. Assign whole studios by name. Recalculate both loads and spare capacities after every move. Draw the shared actor's route between Cedar and Dock whenever their writers differ. Let the reader keep one placement visible while testing another.

Once both writers are within capacity, ask the reader to mark the largest diary cost they think will fit. Add the extra work to Cedar's writer one unit at a time. Pin the last affordable cost beside the first overload, with Dock's spare capacity visible in both. Let the reader move a studio and test the same cost again. The browser sums fictional peak loads. The actual cost of sharing the diary still needs measuring.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
