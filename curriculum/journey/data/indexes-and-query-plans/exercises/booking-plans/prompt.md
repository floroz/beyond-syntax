# Predict the query plan for each report

Generate `Exercise.tsx` next to this prompt. Read [Indexes and query plans](../../lesson.mdx) around `id="booking-plans"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How much work does a query do, and is an index worth maintaining?**

## Interactive experience · Follow the fee back to its booking

Set a slice of the room-ordered index beside a grid of bookings with one row per hour and one column per room. Open 50007, pick a plan for the desk and step through a few visits. Trace each fee to its table cell. The scan passes through neighboring rooms. An index step follows the next matching entry to its booking ID. Zoom out to see the rest of the route, then choose again for finance.

Keep the predicted plans beside the returned counts, fee sums and ten narrow starts. Reveal SQLite's actual choices and their matched forced scans only after both predictions. Compare estimated rows, visits, cache hits and warm median time separately. Let the reader request one example page twice to see how a hit is counted.

Generate the grid and representative paths locally from the synthetic schedule. Label them as illustrations. Replay the lab's recorded results for the two fixed queries. The lab supplies aggregate counters, so the picture cannot identify the particular pages it hit or predict timing for other windows.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
