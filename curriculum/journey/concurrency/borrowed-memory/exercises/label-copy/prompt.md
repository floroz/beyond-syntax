# Choose when to copy a label

Generate `Exercise.tsx` next to this prompt. Read [Borrowed memory and retention](../../lesson.mdx) around `id="label-copy"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How long will a value stay valid, and what will it keep alive?**

## Interactive experience · Move the copy along the conveyor

Start each trial with the same two unscanned labels. Place a copy step at entry or exit, or connect the scanner directly to the sorter. When a copy fires, draw four new cells, fill them from the current source and redirect that instruction's arrow. In direct routing, scan 381 during the jam and wait until it has been routed before scanning 382.

Show the current test result for each choice. Let the reader add checks for 381's destination and the number of labels read before restart. Apply the checks to all three runs side by side, with the routes and bytes copied still visible. Count only the four-letter payload. Replay the invented sequence locally with a fresh queue and scratch space.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
