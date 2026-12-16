# Decide when to return an audio buffer

Generate `Exercise.tsx` next to this prompt. Read [Cancellation and cleanup](../../lesson.mdx) around `id="buffer-return"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When can a resource be reused after a timeout?**

## Interactive experience · Hand out the next six audio cells

Pause the clock at 50 ms with a piano read pointing into a numbered rental. Place the display, cancellation request and return controls beside it. Keep the driver's pending operation and the pool's record of who holds the array on separate lines.

Step to 51, 54 and 55 ms. Assign the drums the first available array and label each cell with the instrument that last wrote it. Show the driver's final outcome beside any cancellation request. Let the mixer read the drums' array at 55 ms.

On replay, give each loan its own ticket, even when the pool lends out the same array twice. Let the reader copy the piano bytes after completion and return each loan. Flag reads or writes after return, including the driver's late write. A second return of the same ticket leaves the current loan alone. Show any tickets still open at the end.

Run a fixed fictional history in the browser. The clock moves by events, with no audio driver, live timer or sound required.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
