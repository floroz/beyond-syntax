# Fit a private test before the till reopens

Generate `Exercise.tsx` next to this prompt. Read [Cutover](../../lesson.mdx) around `id="till-deadline"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When is there enough time to switch writers and verify the result?**

## Interactive experience · Race the 07:54 promise at the till

Fix the till's 07:54 promise at the right edge of a clock strip. Choose at 07:51:50 whether to return immediately or start the private test. Step through the selected work. For a test, unfold a pass and a failure on the last instruction as separate rows. End each row when a waiting customer can spend points. Show the finishing time and margin on either side of the promise.

Work backward by placing the return steps against 07:54, then fitting the test before them. Read off its latest start. Replay with an equally thorough 35-second test. The browser adds the fixed rehearsal durations, with no live writes during any run.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
