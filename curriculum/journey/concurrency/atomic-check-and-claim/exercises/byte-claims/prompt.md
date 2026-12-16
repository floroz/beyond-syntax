# Find every claim on byte 750

Generate `Exercise.tsx` next to this prompt. Read [Atomicity and locks](../../lesson.mdx) around `id="byte-claims"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which steps must appear indivisible to a competitor?**

## Interactive experience · Collect the permissions for byte 750

Start with empty video and photo rulers beside the three lines of code. Give each request a pointer to its next line. Let the reader pause the original at validation, run the other two and resume it. A write adds a band to a ruler. Sending a reply puts a copy of the permission in the recipient's hands.

Pick a file and move the cursor along its ruler or enter a number in *Go to byte*. Highlight every reply covering that byte. Keep the two files' coordinates independent. On replay, bracket the read and write separately with the lock and show each acquisition and release. This browser model steps through invented requests on one thread. Reset clears both claims and replies.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
