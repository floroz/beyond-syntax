# Check two shoots against one actor’s diary

Generate `Exercise.tsx` next to this prompt. Read [Cross-shard transactions](../../lesson.mdx) around `id="actor-bookings"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When do independent writers need to decide together?**

## Interactive experience · Put both call sheets on Friday's calendar

Align the two stages and the actor's diary on a common time axis. Give each crew *Check stage and actor* and *Confirm from this check*. Pin what each crew saw at check time. Let both save independently, then bring their actor claims together on the shared row. Label the intersection with its endpoints and duration. Keep the original observations beside the resulting promises.

Rewind the local calendars and finish one shoot's booking before the other crew checks. Let the second check see the first claim immediately. This run isolates the gap between a check and a write, with no delay in copying the diary.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
