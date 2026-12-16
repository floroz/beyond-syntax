# Replay a purchase at the old till

Generate `Exercise.tsx` next to this prompt. Read [Cutover](../../lesson.mdx) around `id="receipt-restore"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When is there enough time to switch writers and verify the result?**

## Interactive experience · Take the breakfast receipt back to the old till

Compare the new receipt and remaining balance with the old till's records. Preview a repeat and a fresh purchase in separate runs from that same point. Then copy just the zero balance back and try both again. Which request still gets the wrong answer? Restore the receipt too and compare.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
