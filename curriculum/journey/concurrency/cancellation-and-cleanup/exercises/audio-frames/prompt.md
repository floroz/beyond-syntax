# Rebuild stereo frames from partial reads

Generate `Exercise.tsx` next to this prompt. Read [Cancellation and cleanup](../../lesson.mdx) around `id="audio-frames"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When can a resource be reused after a timeout?**

## Interactive experience · Rebuild the left and right channels

Put the twelve source letters above a six-cell array numbered from zero. Keep the original frame boundaries visible. Step the stream cursor past the late bytes and let the reader keep or discard them. For each following read, choose a destination position and a positive maximum count that fits. Each delivery stops at that count, leaving any excess for the next read. Show which cells were filled, skipped or overwritten. On handoff, trace the six cells back to their sources, flag gaps and clear the cells for the next frame.

Reset to the four-byte start and test the next request against both complete frames. In a separate failure case, hide how far the driver advanced. Leave a visible gap at the last known position. The local model uses scripted short reads and never supplies an invented count after that failure.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
