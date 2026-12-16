# Check capacity at the meter handover

Generate `Exercise.tsx` next to this prompt. Read [Transactions and isolation](../../lesson.mdx) around `id="meter-handover"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What can concurrent changes do to a rule that spans rows?**

## Interactive experience · Hand over a meter at half past nine

Start a new morning with two meter slots and the first two runs. Place the proposed hour below them. Step between times when demand changes, listing the active bench IDs beside the slots. At a shared boundary, release ending runs before admitting arrivals. Show the proposed peak and the exact spans above capacity, even when the booking would be refused.

Shift the first run's end between 09:30 and 09:31 and inspect that minute again. Compute demand from these three intervals alone, with instant handovers and no assignments fixed in advance.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
