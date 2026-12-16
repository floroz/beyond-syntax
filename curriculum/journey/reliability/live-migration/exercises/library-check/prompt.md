# Compare both libraries at 100% completion

Generate `Exercise.tsx` next to this prompt. Read [Live migration](../../lesson.mdx) around `id="library-check"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Can data move safely while it is still changing?**

## Interactive experience · Open the library behind “100%”

Start this separate rehearsal with two rows on each side and a shared marker for the history point being compared. Apply just the deletion to the copy and switch between stored rows and playable titles. Select each original to find its match, then reverse direction. Leave unmatched names on the side where they actually exist.

Compare replacing the copy from the original with resuming after the highest finished change. At “100%” the copier sees no later changes to replay, so the gaps survive a restart. Show one possible history where a worker finished the final change while an earlier one was still waiting.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
