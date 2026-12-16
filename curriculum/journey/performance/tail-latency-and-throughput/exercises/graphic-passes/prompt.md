# Split the broadcast graphic into two passes

Generate `Exercise.tsx` next to this prompt. Read [Tail latency and throughput](../../lesson.mdx) around `id="graphic-passes"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which slow requests does a benchmark capture?**

## Interactive experience · Cut the broadcast graphic in two

On a fresh tournament timeline, offer one uninterrupted block or two 40 ms passes with the second beginning at 50 or 500 ms. Keep total graphic work fixed. Pause just as the second pass begins, after any reply and arrival at that instant. Trace the oldest waiting player against their own deadline. Compare the number of timely ranks, longest latency and graphic’s ready time across runs. Use the same local calculation with free pause and resume. Reset restores the single block.

## Motion direction · Watch the machine change jobs

Use the same moving tournament line and recognizable machine as in the first experiment. Open with a pausable preview of requests arriving while the machine draws the top ten. The decision changes the machine’s actual behavior. Let the reader see which job owns it at each instant.

- Follow individual requests from the runners to a growing queue, through 2 ms of rank service and out to the replies. Advance the waiting line into the vacated space. Build the broadcast graphic visibly inside the same machine. Its progress must freeze halfway while ranks flow, then resume from that point as the line stalls again. Never imply an extra machine or a transport cost.
- Stop automatically at the second takeover. Keep the oldest waiting player identifiable in the line, through service and into the reply. Show the player’s own clock ticking through the interruption, including the instant a deadline is missed. For the later takeover, let readers see the queue clear and empty time pass before the new arrival.
- Use a continuous, pausable clock with scrubbing, event jumps and replay. Slow down around handoffs and compress the uneventful middle of the long run. A timeline may support the scene. Changing numbers, fades, a progress bar or decorative motion alone cannot show why the wait changes.

**Watch the run to verify it.** At 50 ms, five replies have left and six players are waiting, including the new arrival. Player 6 asked at 25 ms and gets a reply at 92 ms, after 67 ms. At 500 ms, 100 replies have left and only player 101 is waiting. Their reply arrives at 542 ms, after 42 ms. In order of uninterrupted, early and late plans, check 189, 194 and 200 timely ranks, longest latencies of 82, 67 and 42 ms, and graphics ready at 80, 90 and 540 ms.

## Implementation and checks

- Default-export a React component with no props. For this comparison, keep the original as the default in `Exercise.tsx` and place the live version in `Live.tsx`. Use the lesson’s shared version switch and `schedule.ts`.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results. With reduced motion, keep the diagram still and let the reader step through the same causal sequence. Check a narrow phone, keyboard controls, pause and backward scrubbing.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
