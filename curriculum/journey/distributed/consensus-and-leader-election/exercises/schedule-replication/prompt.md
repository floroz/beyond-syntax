# Rebuild the Sunday schedule message by message

Generate `Exercise.tsx` next to this prompt. Read [Consensus and leader election](../../lesson.mdx) around `id="schedule-replication"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which decisions survive a change of leader?**

## Interactive experience · Rebuild the Sunday schedule one message at a time

Begin with the three disks above. Deliver C's vote to elect B in term 9. Have B store the no-op. Let the reader send just 42 or both 41 and 42. Check the preceding entry's number and term on C. At a mismatch show the missing predecessor and let B back up. On a match, copy the suffix and return a storage acknowledgment. Keep separate markers for stored, known committed and applied beside each calendar. Allow commitment by copy count only when B knows a majority holds its current-term entry.

Step through applying on B, sending the commit position and applying on C. Repeat the copy, acknowledgment, commitment and application steps for a 10:30–11:30 phone-in at `43/9`. Compare its place in the log with the calendar's answer, then reconnect A and highlight the changed suffix. Rewind the local trace to drop C immediately after its vote. Leave unsatisfied steps visible with the evidence each still needs.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
