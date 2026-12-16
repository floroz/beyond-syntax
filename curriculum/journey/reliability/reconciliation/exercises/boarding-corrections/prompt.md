# Schedule corrections before boarding closes

Generate `Exercise.tsx` next to this prompt. Read [Reconciliation](../../lesson.mdx) around `id="boarding-corrections"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which obligations remain open when records disagree?**

## Interactive experience · Fit corrections into the last ten minutes of boarding

Draw ten one-minute columns with nine terminal acceptance slots apiece. Keep 40 urgent passengers and 50 later ones in separate lists. Add six new names at the top of each minute. Reserve places for new arrivals or move them to urgent corrections. Label late names by deadline and count only changes accepted by the terminal. Try clearing a local entry and inspect the same passenger at the terminal.

Pin a schedule that protects the new arrivals. Move enough slots to the urgent list to finish all 40 corrections. Compare who misses a deadline in each run, even if a late change eventually goes through.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
