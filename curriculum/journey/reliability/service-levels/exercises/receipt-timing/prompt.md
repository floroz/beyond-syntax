# Choose when to start and stop the clock

Generate `Exercise.tsx` next to this prompt. Read [Service levels and monitoring](../../lesson.mdx) around `id="receipt-timing"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Whose experience does a service target measure?**

## Interactive experience · Put a stopwatch on the receipt

Open a single receipt with four selectable events in order. Show the first tap, server receipt, acknowledgment and displayed price. Selecting two events draws a bracket and replays the price visible at each end. Mark the one-second deadline relative to the tap even when the bracket moves.

Keep the 80 ms server interval on its own strip. We don't know where it falls relative to the deadline. Show “interval unknown” for pairs that would require a delay we never measured. In this replay the screen says *€50 · Checking…* from the tap until the price changes at three seconds.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
