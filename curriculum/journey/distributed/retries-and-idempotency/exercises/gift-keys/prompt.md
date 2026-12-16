# Assign payment keys to two gifts

Generate `Exercise.tsx` next to this prompt. Read [Retries and idempotency](../../lesson.mdx) around `id="gift-keys"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When is another attempt safe and still wanted?**

## Interactive experience · Match three slips to two gifts

Lay out the two £12 authorizations beside three outgoing slips, with a restart between slips one and two. Let the reader create a label or reuse any earlier one on each slip. Dispatch locks the labels. Run both histories side by side in the browser. At the processor, group arrivals by account and label. Add a statement row for each new payment and mark a returned copy of an earlier receipt as *reused*. Lose the first reply in the completed history.

Trace each answer the worker actually receives back to its charge and forward to the charity's gift records. Mark which gift first caused each charge, even if its reply was lost. Leave both statement totals and any unmatched, shared or misassigned charges visible. Rewind before dispatch to change the scheme. Use the fictional processor's sequential success case throughout this run.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
