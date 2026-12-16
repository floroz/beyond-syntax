# Retry while the first query runs

Generate `Exercise.tsx` next to this prompt. Read [Worker and connection pools](../../lesson.mdx) around `id="query-retry"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which resource is a queued job waiting for?**

## Interactive experience · Try again while the first query runs

Freeze the refresh at second 1. Match the panel’s job ID to the worker and connection still held on the server. Choose whether the panel follows the original ID or queues a second temperature job and waits for that ID. Keep the original three jobs in order on both paths.

Step to the first releases and then to the panel’s result. Show which chart each worker picks up, both temperature save times if applicable and the extra time spent holding a connection. Compare the two paths from the same timeout using the fixed durations above in the browser. Reset to second 1.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
