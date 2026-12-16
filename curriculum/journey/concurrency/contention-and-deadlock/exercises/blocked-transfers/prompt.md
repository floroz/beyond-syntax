# Find what each kiosk is waiting for

Generate `Exercise.tsx` next to this prompt. Read [Contention and deadlock](../../lesson.mdx) around `id="blocked-transfers"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Can any of the waiting operations make progress?**

## Interactive experience · Resume the transfer at East

Open on two identical *Moving credit…* displays and a receipt at the third kiosk. Let the reader inspect clocks, balances and lock ownership in either paused run. Place each numbered lock beside its holder and keep the next line of each transfer visible. Ask the reader to connect a waiting kiosk to its blocker.

Step East once. Draw a dependency only when a kiosk actually asks for a lock someone else holds. Remove the arrow at release. Let the reader keep stepping or advance the clock alone. The local browser replay uses fixed turns and an invented clock. Reset restores ten credits per card and runs up to the chosen pause.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
