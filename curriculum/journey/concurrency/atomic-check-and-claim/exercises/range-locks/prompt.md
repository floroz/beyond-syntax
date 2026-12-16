# Choose a lock for overlapping ranges

Generate `Exercise.tsx` next to this prompt. Read [Atomicity and locks](../../lesson.mdx) around `id="range-locks"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which steps must appear indivisible to a competitor?**

## Interactive experience · Move the check or stretch the lock

Restore the three requests and empty rulers. Let the reader move validation before the check, or stretch a single lock from the initial check through the decision. For the lock, choose the whole server, a file or a file and starting byte. Display the key beside its holder. Park a blocked request on the line it still needs to run and let the next arrival take a turn.

Only the original validation pauses. Resume it and follow each request to its reply. At each lock release, give the next turn to the earliest waiter for that lock. Keep the order of validation starts beside the grants. Move the second range along the ruler or choose *Start at 500* or *Start at 1000*. Keep its length fixed at 1,000 bytes within a 2,000-byte video. Each change replays the same local arrivals from scratch. Show which requests are waiting when the photo arrives and what each still needs.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
