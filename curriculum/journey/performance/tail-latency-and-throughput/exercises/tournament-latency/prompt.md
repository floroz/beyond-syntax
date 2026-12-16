# Compare benchmark and tournament reply times

Generate `Exercise.tsx` next to this prompt. Read [Tail latency and throughput](../../lesson.mdx) around `id="tournament-latency"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which slow requests does a benchmark capture?**

## Interactive experience · Race the benchmark against the players

Show both release choices and their costs. After a provisional pick, run the new version on aligned benchmark and tournament clocks. Step to *Just before 80*, *First reply* and *Next send*. Link script replies to later sends through preparation. Keep tournament arrivals fixed.

Pin player 3 through waiting, service and sorting. Sort each run’s latencies separately, marking the first position covering 99%. Keep the times and positions readable. Compare both releases against the tournament’s rank and graphic deadlines. Let the reader reconsider.

Run these fictional schedules in the browser. Each rank starts when both player and machine are ready. Keep a revisitable event list and reset both clocks together.

## Motion direction · Follow the same request

Draw two working copies of the new machine on a common clock. A script feeds one copy, runners feed the other. Start with a short, pausable preview of the opening traffic in view. Hold the full run for a release pick. Let readers see the mechanism before they touch a control.

- Animate each request from its source to the back of a real line. Keep its identity as the line advances into the machine and replies leave. The script must visibly wait for the returning reply and prepare for 3 ms before sending again. The runners keep arriving every 5 ms, even while the machine builds the top ten.
- Show the graphic taking shape **inside** the resource that would serve a rank. The front of the queue cannot advance through that occupied machine. When it opens, let the line drain with a visible 2 ms service interval. Movement illustrates the existing schedule and adds no network delay.
- Make player 3 recognizable in motion and in a synchronized personal clock. Let the reader mark 60 ms, watch the deadline pass while the player is still waiting, then see the handoff from waiting to service to reply. Carry that identity through a visible rearrangement of replies from arrival order into latency order.
- Use one continuous, pausable clock. Slow down around the first handoffs, compress uneventful stretches and label the time. Allow scrubbing, event jumps and replay. A change of numbers, a fade, a moving cursor over a static chart or an unrelated looping animation cannot explain this queue on its own.

**Watch the run to verify it.** At intermediate frames the actual traffic and graphic should be moving. Just before 80 ms, show 1 versus 16 waiting. At 82 ms both first replies arrive. At 85 ms the script sends again and player 3 is in service. At 86 ms that player has waited 74 ms and run for 2 ms. After sorting, identify position 183 of 184 at 2 ms and position 198 of 200 at 76 ms. Compare 200 versus 189 timely ranks, both graphics ready at 80 ms, and the 198-rank target.

## Implementation and checks

- Default-export a React component with no props. For this comparison, keep the original as the default in `Exercise.tsx` and place the live version in `Live.tsx`. Use the lesson’s shared version switch and `schedule.ts`.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results. With reduced motion, keep the diagram still and let the reader step through the same causal sequence. Check a narrow phone, keyboard controls, pause and backward scrubbing.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
