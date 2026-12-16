# Decide what to do after a payment timeout

Generate `Exercise.tsx` next to this prompt. Read [Partial failure and timeouts](../../lesson.mdx) around `id="silent-payment"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which remote outcomes fit the caller's observations?**

## Interactive experience · Behind the till at 11:45

Show one €18 attempt, two seconds elapsed, no reply and the empty list. Offer *Take another €18 payment* and *Check this attempt*. Keep the seller's view fixed above two possible journeys for the original request. Reveal them after the choice. Run the chosen action immediately. A lookup checks only completed charges for the original reference. Then finish any pending original before the second payment. Each completed charge prints its own row on the buyer's statement.

Rewind to compare the other button. Let the reader move the original completion just before the check and lose its reply. Redraw the list at the line. These are scripted possibilities in the browser, with no live payments or odds attached.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
