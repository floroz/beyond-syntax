# Recover a pending receipt after restart

Generate `Exercise.tsx` next to this prompt. Read [Asynchronous handoffs](../../lesson.mdx) around `id="receipt-restart"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What has to happen before you can reply and finish work later?**

## Interactive experience · Restart while the receipt is still due

Put the upload beside an email instruction containing the recipient, message and mail ID. Choose where to keep the instruction. Step through saving the file and replying. On *Restart*, clear the program's memory and leave the store intact. Let the reader inspect what a search for pending instructions returns.

Rewind to just before the transaction commits and stop there instead. Show the surviving records and the browser's last message together. This local browser model starts each run empty and assumes the store survives the program's exit.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
