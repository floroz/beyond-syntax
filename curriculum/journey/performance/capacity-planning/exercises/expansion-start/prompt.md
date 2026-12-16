# Find the latest start for expansion

Generate `Exercise.tsx` next to this prompt. Read [Capacity planning](../../lesson.mdx) around `id="expansion-start"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How far ahead of demand do you need to act?**

## Interactive experience · Book four months before the first limit

Open a calendar at today’s 6,400 operations/s. Mark both tested rates, the possibility of maintenance during the rush and the month-six restore limit. Let the reader book a start today or next month. Keep build, rehearsal and retry visible inside one four-month block. Ask which passing rate the old system needs to stay under while maintenance can overlap the peak.

Overlay the two growth curves on the booking. Step to *Last evening on the old system*, *First limit* and *Latest start*. Trace four months backwards from each forecast’s first constraint, extending the calendar before today when needed. Label the time available or exposed in months and days, and keep the forecast values readable at each step.

Calculate these fictional scenarios in the browser from the original peak and compound factors. Use 30-day months, round only displayed values and keep the two forecasts separate. Reset clears the booking.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
