# Trace an old price to its snapshot

Generate `Exercise.tsx` next to this prompt. Read [Snapshots and cache invalidation](../../lesson.mdx) around `id="price-snapshot"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which version of the data did a read actually see?**

## Interactive experience · Open the receipt for an old price

Begin with two identical pages. Bypass the cache for every read. Open the original read to reveal its database and snapshot time. On the main database, choose between repeating a query in the same fixed view and starting afresh. On the standby, mark the sale on the log and advance separate received and applied positions. Take a new snapshot on either side of the applied marker crossing the sale.

Compare each returned revision with the editor's minimum of 42. Hide the original receipts and repeat once both routes are current. Use independent local histories. The log shows event order, with no assumed replication speed.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
