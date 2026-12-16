# Release an old price after a sale

Generate `Exercise.tsx` next to this prompt. Read [Snapshots and cache invalidation](../../lesson.mdx) around `id="delayed-price"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which version of the data did a read actually see?**

## Interactive experience · Hold a price reply across the sale

Draw separate lanes for the database, replies in transit, the cache and the editor's page. Pause the shopper's reply with its price, revision and original read time attached. Step through the change, the clear and its acknowledgment. Release the reply, then open both reads at 09:02:02. Trace each price back to the event that supplied it.

Rewind and deliver the reply just before the clear instead. Show a miss as a fresh lookup. Let the reader choose which event details to retain, then inspect the two page histories with only those details visible. The browser replays the invented events for this one product, with no background requests.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
