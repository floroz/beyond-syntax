# Match the confirmation to the billing record

Generate `Exercise.tsx` next to this prompt. Read [API contracts](../../lesson.mdx) around `id="support-promise"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which result does a successful response guarantee?**

## Interactive experience · Print a promise beside the tick

Open the account history at 11:59 with the July schedule and the support reference on separate lines. Pin the reader's wording beside the reference. Advance to noon and follow billing's read of the schedule onto the statement. At 12:02 let the agent open the case. Keep the chosen sentence in view against the statement.

Select the reference to trace back to the record that produced it. Let the reader change just the wording and replay the same minute. Use a fixed fictional history in the browser, with a reset to 11:58.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
