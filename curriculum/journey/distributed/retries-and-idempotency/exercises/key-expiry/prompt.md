# Deliver a payment as its key expires

Generate `Exercise.tsx` next to this prompt. Read [Retries and idempotency](../../lesson.mdx) around `id="key-expiry"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When is another attempt safe and still wanted?**

## Interactive experience · Follow a payment that arrives a day late

On a local timeline, send the original at hour 0 and hold it in transit. Deliver the retry at hour 1. Start a 24-hour band at that arrival. Let the original arrive at hour 24, 25 or 26. Compare a processor that keeps the key throughout with one that forgets it the instant protection ends. Keep the charity's saved key visible throughout.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
