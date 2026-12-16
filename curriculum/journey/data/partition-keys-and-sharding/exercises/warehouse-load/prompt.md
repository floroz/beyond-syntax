# Assign warehouses to writers

Generate `Exercise.tsx` next to this prompt. Read [Partition keys and sharding](../../lesson.mdx) around `id="warehouse-load"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How would a split distribute load and affect checks across records?**

## Interactive experience · Fit whole warehouses onto the writers

Start with three 60-unit warehouse cards and two empty columns marked at 100. Choose a named destination for each card. Show each writer's total, any excess above the line and the unassigned work. Keep the system total beside the busiest writer. Add a third column and choose the placements again.

Switch to a separate summer minute with Coast at 115, Valley at 65 and Hill at 60. Try four writers, then five. Leave cards whole and let the reader inspect every assignment. The browser sums these invented loads for one minute at a time, with identical capacity and no added cost for moving work.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
