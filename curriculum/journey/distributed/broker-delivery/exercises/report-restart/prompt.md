# Recover the lunch report after a crash

Generate `Exercise.tsx` next to this prompt. Read [Broker delivery and consumer offsets](../../lesson.mdx) around `id="report-restart"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Where should a consumer resume after a crash?**

## Interactive experience · Pull the plug on the lunch report

Place a movable reading cursor above entries 41 and 42. Below them put the saved bookmark and report total. Choose *Save next read* or *Add lunch*, then interrupt. Remove the cursor, pin a copy of the surviving pair and start the replacement at the bookmark. Step until it reaches 42. Keep the recovered pair beside the original one when replaying the other order.

For a third run, enclose the check for 41, the addition and the advance in a single transaction. Lose the commit reply. Let the reader reopen the store under either possible outcome and recover from what they find. This browser model uses retained entries, one worker and eventual recovery. A restart simply discards unsaved work.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
