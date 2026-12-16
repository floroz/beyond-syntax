# Route three reads before their deadlines

Generate `Exercise.tsx` next to this prompt. Read [Replication and read consistency](../../lesson.mdx) around `id="read-routing"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which reads can a copy serve, and how fresh must it be?**

## Interactive experience · Route three reads against the clock

Reset to the table's common instant. Keep the two positions on each database, East's measured age and its 35 ms replay marker visible. Give the primary twelve slots available only at time zero. Place the report and two editor requests beside a shared clock with deadline marks at 25 and 60 ms.

Assign each request to a database. Offer an immediate start or, on a lagging replica, a wait for 820. Reserve primary slots immediately. Draw each wait, pin the snapshot when the query starts and extend its bar by 10 ms. Compare version or age separately from finish time. Leave an unknown wait open without inventing a speed for West. Reallocate from zero to try another plan. Calculate the bars locally using the given times. Queries run independently with no network cost.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
