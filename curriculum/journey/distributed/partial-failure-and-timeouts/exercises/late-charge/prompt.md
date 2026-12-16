# Follow a late charge after the cake sells

Generate `Exercise.tsx` next to this prompt. Read [Partial failure and timeouts](../../lesson.mdx) around `id="late-charge"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which remote outcomes fit the caller's observations?**

## Interactive experience · The box and the payment slip

Reset the local sale to one unresolved attempt and a box held until noon. Put a stock ticket beside a contact slip with the sale reference and amount. Advance to noon. Let the seller release the box, assign it to the next buyer and decide whether to close the first slip or leave an owner and a next contact time.

Post the €18 charge at 12:01. Match it against the original reference even if the slip was closed. Show who will pick up the refund, or flag an unassigned debt. Keep money owed separate from a refund actually paid. Rewind to 11:45 and substitute a guaranteed final decline for the silence. Let the seller reconsider a new tap while the cake is free.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
