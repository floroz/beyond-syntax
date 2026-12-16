# Find the forty missing acknowledgments

Generate `Exercise.tsx` next to this prompt. Read [Vertical and horizontal scaling](../../lesson.mdx) around `id="fleet-bottleneck"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When would a larger machine help more than additional machines?**

## Interactive experience · Find forty missing acknowledgments

Open on twin fleet reports with the send, check and reply counts above. Keep the stage capacities covered. Let the reader mark where the queue will grow, then step through a second of steady traffic. Follow each group of readings from the vans through checking, writing and the standby copy. Match outstanding trips in the service to the same IDs still held on the vans. Erase a local reading only after both copies are durable.

Reveal the tested rates below and apply one quote per fleet. Choose an empty start or let the old fleet run for a minute first. In the latter case carry the 2,400 waiting trips forward in their original queue. Keep input fixed at 100/s and display the maximum rate separately from actual replies. Compare the queue after one and two more minutes. Restore the chosen starting queues before switching quotes.

Use a local browser calculation with the fictional rates below. Pass the smaller of available work and stage capacity through each stage per second, ignoring startup delay. Keep a readable record of arrivals, checks, replies and changes in both queues. Reset to the original reports.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
