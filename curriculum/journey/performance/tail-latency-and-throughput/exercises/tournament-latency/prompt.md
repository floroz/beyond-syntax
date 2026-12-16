# Compare benchmark and tournament reply times

Generate `Exercise.tsx` next to this prompt. Read [Tail latency and throughput](../../lesson.mdx) around `id="tournament-latency"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which slow requests does a benchmark capture?**

## Interactive experience · Race the benchmark against the players

Show both release choices and their costs. After a provisional pick, run the new version on aligned benchmark and tournament clocks. Step to *Just before 80*, *First reply* and *Next send*. Link script replies to later sends through preparation. Keep tournament arrivals fixed.

Pin player 3 through waiting, service and sorting. Sort each run’s latencies separately, marking the first position covering 99%. Keep the times and positions readable. Compare both releases against the tournament’s rank and graphic deadlines. Let the reader reconsider.

Run these fictional schedules in the browser. Each rank starts when both player and machine are ready. Keep a revisitable event list and reset both clocks together.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
