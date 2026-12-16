# Test a paging rule across four nights

Generate `Exercise.tsx` next to this prompt. Read [Paging and incident response](../../lesson.mdx) around `id="night-pages"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When would interrupting someone change the outcome?**

## Interactive experience · Wake the engineer on four different nights

Start with a driver's phone, the busy gauge and a reminder that switching takes one full minute. Choose a rule, then advance four covered strips together, one minute at a time. Use the fixed histories below in the browser. Label quiet gaps on D “no offer” and other zeroes “on time.”

Mark a ringing phone at the end of the triggering minute and bracket the whole switching minute. Starting in the following minute, place each rescued delivery beside its original expiry. Leave the original counts readable. Selecting a minute explains whether the engineer could have helped yet.

Rewind and run a second rule on the same strips. Pair the results by night, including pages, rescues and interruptions with no rescue. Let the reader point to the particular offers that justified a wake-up.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
