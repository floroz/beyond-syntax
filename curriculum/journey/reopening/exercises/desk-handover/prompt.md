# Prepare the handover for the next desk

Generate `Exercise.tsx` next to this prompt. Read [Closing incident · Recovery under a deadline](../../lesson.mdx) around `id="desk-handover"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What can resume now, and what still needs an owner?**

## Interactive experience · Leave instructions for the next desk

Build a draft from the chosen edition list, score status, last worker check and print log. Let the reader withhold individual files and inspect why a file cannot publish. Attach an owner, next update and release condition to outstanding work. Leave unchecked facts marked with the time of the last observation.

Read the draft from the incoming desk. Advance a copy of the clock with no new evidence. Show which files the desk would publish at six, who is due to call next and any held edition or outstanding job with nobody assigned. If a build is still waiting, let it pass verification after the cutoff. Keep it off the six o'clock list and ask who will arrange its next slot. Let the reader amend the draft and replay the handover.

Put the worked handover beside the reader's draft on request. Mark where the two schedules differ. Keep the reader's instructions intact, including any decision to defer a verified edition.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
