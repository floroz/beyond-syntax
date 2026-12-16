# Save an invoice after the renderer crashes

Generate `Exercise.tsx` next to this prompt. Read [Process and service boundaries](../../lesson.mdx) around `id="renderer-crash"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What would a separate process or an independent release buy?**

## Interactive experience · Crash the renderer and try the next save

Choose A, B or C to draw the invoice and PDF roles above one store. Enclose each process with a solid line and label which roles must ship together. Start with 71 pending. Load the logo, remove the entire failed process and try saving 72. At restart pause before any PDF finishes. Leave the save result beside the pending invoice numbers.

Reset with 71 alone. This time keep both roles alive and have a separate connection take an exclusive database lock. Try fetching 71 and saving 72 with no time to wait. Trace each attempt to the point where it stops. Release the lock to inspect the store.

Run the two failures separately in the browser. Use the fictional invoice records and process rules above. The underlying local experiments used a mail worker.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
