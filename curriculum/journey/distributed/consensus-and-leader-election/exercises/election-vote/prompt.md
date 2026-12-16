# Predict how server B will vote

Generate `Exercise.tsx` next to this prompt. Read [Consensus and leader election](../../lesson.mdx) around `id="election-vote"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which decisions survive a change of leader?**

## Interactive experience · Open C's ballot at server B

Show B's records through 40 and the extra concert request beside C's ballot. Separate the election round from the last entry's round and number. Let the reader pick the fields to compare and predict B's answer. Process the higher election round, then apply the voting rule. Underline the decisive comparison and record the actual vote separately from the prediction.

Let the reader hide the unconfirmed entry on B and compare the two lists again. Keep this imagined vote for C outside the legal sequence. Reveal A's log and the path of its confirmation to the producer. Trace which entries had two copies and where the commit notice vanished. Model three fixed voters and scripted deliveries entirely in the browser.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
