# Recover a build after acknowledging the webhook

Generate `Exercise.tsx` next to this prompt. Read [Webhook acknowledgments](../../lesson.mdx) around `id="build-recovery"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What does a successful response let an event sender forget?**

## Interactive experience · Recover the build after the reply

Show the host's outstanding delivery, the receiver's memory and its durable records beside a two-second reply window. Choose a save plan and step through it. Let the reader send 200 at a step boundary. Retire the host copy on timely receipt and restart the receiver immediately. If the reader waits for the build, show the host scheduling a retry at two seconds. Compress the remaining build time. Save the result against the push and restart after the late reply, with the retry still due.

Switch to the worker's view. Hide the original payload. Let the reader inspect surviving rows, try an event lookup or fetch code by branch or recorded revision. Compare the chosen build with the promised push. Rewind the receipt-and-job plan and lose the database's commit confirmation. Withhold 200 through the deadline. On redelivery, check both possible outcomes. Reuse the committed pair or save both rows if the transaction aborted. All deliveries, commits and code lookups use local fictional records.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
