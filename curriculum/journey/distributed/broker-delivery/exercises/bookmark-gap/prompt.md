# Place the bookmark when jobs finish out of order

Generate `Exercise.tsx` next to this prompt. Read [Broker delivery and consumer offsets](../../lesson.mdx) around `id="bookmark-gap"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Where should a consumer resume after a crash?**

## Interactive experience · Place the bookmark when 59 finishes first

Start with L7 from position 41 already counted and everything through 57 complete. Give 58 and 59 separate task rows. Pause 58 and finish 59. Let the reader place the bookmark before the gap or beyond both entries. On restart erase the tasks, leaving only the saved bookmark and report rows.

Step through the remaining entries. Trace each lunch on the report back to the position that added it. Mark any skipped entry even if the total looks right. Replay the same choice with the approvals swapped, then try the other bookmark. Use a fixed local list ending at 59 and show only the two lunches in the subtotal.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
