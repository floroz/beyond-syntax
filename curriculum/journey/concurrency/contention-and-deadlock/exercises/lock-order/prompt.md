# Choose the order of the card locks

Generate `Exercise.tsx` next to this prompt. Read [Contention and deadlock](../../lesson.mdx) around `id="lock-order"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Can any of the waiting operations make progress?**

## Interactive experience · Change the order of the locks

Pin the debit and credit instructions above the kiosks. Start with all locks free. Choose one arcade lock or a lock per card in number order. Pause East as soon as it takes its first lock. Let West and the third kiosk each run as far as they can. Check who holds what and whether the third receipt prints before East resumes.

Reset to a fresh pair for the nightly job. Alternate requests, then let the reader reorder the correction's locks and replay. Use the same browser rules for ownership and wait arrows in every run.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
