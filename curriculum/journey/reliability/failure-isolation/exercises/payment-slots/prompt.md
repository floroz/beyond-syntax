# Reserve workers for file requests

Generate `Exercise.tsx` next to this prompt. Read [Failure isolation and circuit breakers](../../lesson.mdx) around `id="payment-slots"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How much work can a struggling dependency safely take?**

## Interactive experience · Find two places for the file lists

Line up four buyer receipts and two file requests beside four empty worker places. Choose where to put the two payment slots or remove the limit. Step through arrivals in order. Log each dispatch on the drive's side. Leave the provider's record hidden while the call goes unanswered. A worker waiting for a slot still occupies a place.

Stop first at the list deadline, then just after the two-minute timeouts, before any new dispatch. Keep separate labels for refused, waiting, sent without confirmation and list completed or late. Release timed-out workers while leaving the corresponding payment records open. Compare a different admission rule from the same empty start. All six arrivals and the silent provider are simulated in the browser.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
