# Send twenty readings at once

Generate `Exercise.tsx` next to this prompt. Read [Vertical and horizontal scaling](../../lesson.mdx) around `id="van-bursts"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When would a larger machine help more than additional machines?**

## Interactive experience · Line up twenty vans at the same instant

Start an independent local replay of upgraded A with two pools of eight and 50 ms holds. Switch between even sends and batches. Align the first twenty readings by send time, with marks for signature completion, write start, reply and each van’s 100 ms deadline. Step between adjacent replies to find the last one on time. Keep fractional times exact in ticks of 1/1,200 second.

Extend the run through the last reply, recording the number still waiting at ten seconds separately from the timely count. Leave a table of times for the selected batch. Reset to an empty system before changing the arrival pattern.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
