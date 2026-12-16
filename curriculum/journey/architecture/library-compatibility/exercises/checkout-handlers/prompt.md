# Follow a checkout error to the supplier’s ledger

Generate `Exercise.tsx` next to this prompt. Read [Library compatibility](../../lesson.mdx) around `id="checkout-handlers"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How can an upgrade change behavior without changing a call site?**

## Interactive experience · Trace one click into the supplier's books

Start with the two passing tests beside the ordered handlers. Pin the reader's chosen counter. Run one checkout per version with UTF-8 `oops`. Follow each request to the supplier, then step the returning error down the handler list until the first match. Leave any unvisited handler marked *Skipped*. Let the reader inspect which error categories would match in isolation.

Open the supplier's ledger next to checkout. Each issuance adds a card and £25. Each readable reply adds a visible code. Keep all three counts beside the chosen observation. Reset both ledgers for a replay.

Use the two sets of error labels above in a local browser simulation. The successful responses, shop and supplier are fictional. No Python package runs and no purchase leaves the page.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
