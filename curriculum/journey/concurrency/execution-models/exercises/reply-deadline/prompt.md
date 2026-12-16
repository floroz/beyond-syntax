# Check replies for speed and build history

Generate `Exercise.tsx` next to this prompt. Read [Event loops, threads and processes](../../lesson.mdx) around `id="reply-deadline"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Where can a second task run, and which state will it see?**

## Interactive experience · Audit the fastest reply

Plot the table's reported starts and finishes as individual points on a shared clock. Leave the space between them blank. Isolate the calculation rows and let the reader move the deadline from 120 to 80 ms and toggle the marker requirement independently. Attach each lookup result to its start point. Keep excluded rows legible even when no run qualifies.

Use the recorded numbers locally. Switching back to the read rows changes the work being compared. No browser timing or simulated CPU activity enters this plot.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
