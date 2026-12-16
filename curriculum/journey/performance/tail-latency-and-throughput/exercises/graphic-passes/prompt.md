# Split the broadcast graphic into two passes

Generate `Exercise.tsx` next to this prompt. Read [Tail latency and throughput](../../lesson.mdx) around `id="graphic-passes"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which slow requests does a benchmark capture?**

## Interactive experience · Cut the broadcast graphic in two

On a fresh tournament timeline, offer one uninterrupted block or two 40 ms passes with the second beginning at 50 or 500 ms. Keep total graphic work fixed. Pause just as the second pass begins, after any reply and arrival at that instant. Trace the oldest waiting player against their own deadline. Compare the number of timely ranks, longest latency and graphic’s ready time across runs. Use the same local calculation with free pause and resume. Reset restores the single block.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
