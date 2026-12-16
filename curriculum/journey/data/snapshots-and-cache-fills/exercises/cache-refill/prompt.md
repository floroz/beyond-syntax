# Test which prices can refill the cache

Generate `Exercise.tsx` next to this prompt. Read [Snapshots and cache invalidation](../../lesson.mdx) around `id="cache-refill"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which version of the data did a read actually see?**

## Interactive experience · Empty the cache and send the old reply again

Split the proposed repair into a freshness question and a later insertion. Place the price change and clear before, between or after those steps. Skip insertion if the database says 41 is out of date. Inspect the cache after both steps and the clear, then open the editor's page.

Reset with an empty value slot and a separate minimum revision. Choose whether a clear forgets everything or raises that minimum, removing any older value at the same instant. For the latter policy, accept a fill in one step only if it meets both the minimum and any current entry. Step through message 42 and a fill of 42. Evict the value, choose whether to retain the minimum, then deliver message 41 and the old reply. Show the comparison each time, including why a message can only raise the minimum.

In a separate local trial, start with 41 in the cache and show *Saved* as soon as the database commits 42. Open the editor's page before message 42 arrives, deliver the message and open it again. Fetch a fresh price on a miss. Keep the saved revision visible beside what the cache knows.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
