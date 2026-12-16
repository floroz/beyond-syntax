# Choose the next two jobs at second four

Generate `Exercise.tsx` next to this prompt. Read [Backpressure and admission](../../lesson.mdx) around `id="job-admission"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Who should wait when work arrives faster than it can finish?**

## Interactive experience · Choose the next two jobs at second four

Pause at second 4. On the planner’s side show four job cards with arrival, duration and deadline. Across the boundary show two completed batches, two empty places and an empty service queue. Let the reader count backwards from each deadline to mark its last start, then send any pair. When a place opens, offer the remaining eligible jobs. Move expired cards to a visible follow-up list with their original arrival times.

Step through starts and finishes. Fill each end of the route only when its coordinate returns. Count completed shop batches separately. Select a batch to compare the wait on each side of the boundary. Keep the two clocks and the dispatch history readable at every step. Replay the invented schedule locally in the browser, with no delay for choosing a card. Reset to second 4 to try another pair.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
