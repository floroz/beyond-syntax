# Replay a playlist edit after a restart

Generate `Exercise.tsx` next to this prompt. Read [Live migration](../../lesson.mdx) around `id="edit-replay"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Can data move safely while it is still changing?**

## Interactive experience · Play the same edit twice

Move the song and stop with the playlist at revision 9 and the marker still at the restart point. Restart once with only the changed playlist saved, then again with the edit number and result saved alongside it. Follow the first song and the reply to edit 42 in each run. Try the same instruction under a fresh number to check that the listener can make another move.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
