# Replay the platform updates in both orders

Generate `Exercise.tsx` next to this prompt. Read [Fencing stale writers](../../lesson.mdx) around `id="platform-updates"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When does a former writer lose the power to act?**

## Interactive experience · What did the passenger on the stairs see?

Open on two identical final boards. Let the reader uncover the arrival logs by rewinding to the handover announcement. Set out two undelivered messages, *16 · Platform 2* and *18 · Platform 4*. Choose which reaches the board first, compare its grant against the saved maximum and show the result on the display. Keep a small copy of the display after each arrival, including a rejected one.

Run the other order alongside it. Line up the two announcements, the passenger's first view and the final records. The browser applies one signed message per grant and saves the comparison result and any display change atomically.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
