# Trace the build history a worker can read

Generate `Exercise.tsx` next to this prompt. Read [Event loops, threads and processes](../../lesson.mdx) around `id="worker-history"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Where can a second task run, and which state will it see?**

## Interactive experience · Look inside the worker’s build history

Start again with empty histories. Draw a box around each process and one history inside each box. Place the report or the blocking call on a ready worker. Switch the worker between a thread alongside the builder and a thread in its own process. At zero the builder always writes 37 in its own history before handing off any work.

Pause at the report's first instruction. Trace its lookup to the history it can read, then let the reader send the resulting reply. Show the reply beside the deadline. Use the same idealized browser clock, with no delay for dispatch or data transfer.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
