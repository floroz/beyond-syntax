# Publish two edits to the same schedule

Generate `Exercise.tsx` next to this prompt. Read [Tables, keys and constraints](../../lesson.mdx) around `id="playlist-edits"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What does one row represent, and which combinations are valid?**

## Interactive experience · Publish two edits from the same playlist

Show the two editors' private copies above the published playlists. Step through the move, then the extension to 13:10. After each save, trace every published copy of ID 17 back to the editor who supplied it.

Replay locally with a version check. Compare all affected versions and replace the lists together in one step, advancing each changed version. On refusal, keep the draft beside the published list so the reader can reload and reapply just the intended edit. Finally restore Monday's original lists and try moving 17 to Window at 16:00 with overlap protection on. Show both playlists after the attempt.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
