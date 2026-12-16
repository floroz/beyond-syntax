# Track the PDF backlog during a release freeze

Generate `Exercise.tsx` next to this prompt. Read [Process and service boundaries](../../lesson.mdx) around `id="release-freeze"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What would a separate process or an independent release buy?**

## Interactive experience · Spend the first hour after the freeze

Hold the two process outlines fixed and switch only the release policy. Try replacing the renderer at hour zero. Mark which versions can run under the freeze, then advance the clock one hour at a time or jump to hour 24. Plot pending PDFs as the difference between arrivals and completed jobs.

At hour 24 install any blocked repair. Ask the reader to predict how many of the next 30 slots the incoming invoices need. Compare the prediction with ten arrivals, fill one slot per arrival and use any remaining slots for waiting jobs. Repeat by the hour. Let the reader cut capacity to ten and watch the next hour's queue. Compare with permission for an emergency joint release at hour zero.

Use invented whole-hour rates and an empty starting queue for each browser replay. Show unused capacity only in the hour it was available.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
