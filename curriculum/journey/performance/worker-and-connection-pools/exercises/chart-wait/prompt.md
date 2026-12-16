# Trace a chart through both pools

Generate `Exercise.tsx` next to this prompt. Read [Worker and connection pools](../../lesson.mdx) around `id="chart-wait"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which resource is a queued job waiting for?**

## Interactive experience · Follow light from the waiting list to the database

Start at refresh with the three charts in order, two empty worker places and the summary occupying one of three connections. Put a deadline at second 5. Place the original run above the reader’s choice on the same clock. Step through *Pickup*, *First releases* and *Last save*. On each chart row, draw a bracket from pickup to save with a second bracket inside it for the connection hold. Show empty places as well as waiting jobs.

Selecting light links its list entry to both brackets. Show its pickup, query start and save times in both runs. Count occupied chart worker time inside seconds 0–4, including any gap between the brackets. Let the reader swap purchases, then move the complete summary before refresh and compare again.

Replay these invented, fixed durations locally in the browser, releasing resources before assigning waiting work at each instant. Each change starts with a fresh list. Keep a table of times for each step, with controls to go back or reset.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
