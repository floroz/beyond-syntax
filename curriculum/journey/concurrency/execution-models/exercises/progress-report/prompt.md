# Schedule a progress report during a download

Generate `Exercise.tsx` next to this prompt. Read [Event loops, threads and processes](../../lesson.mdx) around `id="progress-report"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Where can a second task run, and which state will it see?**

## Interactive experience · Fit a progress report into the download

Put the sender's clock above a single thread. At zero show the new history entry and let the reader choose a download call. At 12 ms offer the report strip. Let the reader place the strip or type a whole number from 0 to 120 in *Start at (ms)*. If it's too early, mark the first legal start and run the report then. A later choice leaves the thread idle once it's free. The sender's tick stays at 120 ms even if the report is still running.

Run this invented schedule locally in the browser. Label the thread by who has the turn, including time spent waiting inside a call. Replay from zero with the other library and keep the two finish marks for comparison.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
