# Trace each credit back to a track

Generate `Exercise.tsx` next to this prompt. Read [Joins, grouping and counts](../../lesson.mdx) around `id="track-credits"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When tables meet, how many times should each item count?**

## Interactive experience · Rebuild the single from catalog rows

Keep the six-minute playback strip above the three catalog lists. First let the reader mark the published IDs for each release and enter expected totals. Then unfold Ink's track cards into track–writer pairs. Lay one segment per resulting row under the playback strip. Label each segment with its source ID, duration and writer or blank. Selecting a segment locates the recording on the original strip.

Switch between keeping blanks, dropping them and counting distinct IDs and distinct durations separately. On each switch, show which contributions survive in each total. Add a third writer to 31 without touching the audio. Recompute the strips and counts from the local catalog, with undo for the new credit.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
