# Trace an email with no saved confirmation

Generate `Exercise.tsx` next to this prompt. Read [Asynchronous handoffs](../../lesson.mdx) around `id="mail-acceptance"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What has to happen before you can reply and finish work later?**

## Interactive experience · Stop between acceptance and proof

Lay out browser, portal and provider tracks on one clock. Choose the reply point and step through both uploads. Mark each browser deadline relative to arrival. Show events at the same millisecond in order. Freeze after the second provider acceptance and before the local write. Compare reply times with the other design from a clean start.

Replay with the stop at 210 ms, after the second commit and any immediate browser reply, just before sending. At restart put the two local stores side by side, hiding the provider tracks. At 500 ms either leave the row pending in both runs or resend it in both. Reveal the provider tracks and step to 600 ms. Compare distinct acceptances with the portal's proof for each file. Rewind to restart and try the same action with the provider remembering mail IDs.

Use a local event sequence with the times above. Initially the fictional provider accepts every send as new. With memory on, it returns its prior acceptance for the same mail ID and identical body within 24 hours. The browser sends no real mail. Reset clears both histories.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
