# Cut the link halfway through a booking

Generate `Exercise.tsx` next to this prompt. Read [Cross-shard transactions](../../lesson.mdx) around `id="booking-disconnect"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When do independent writers need to decide together?**

## Interactive experience · Lose the link halfway through a booking

Reset to free calendars on separate writers. Choose *Save Dock's stage* or *Save the actor* and cut the connection. Keep the surviving reservation visible beside the missing one. Replay with both claims held pending a shared decision. Keep the crew waiting while the link is down. Reconnect and deliver either a commit that confirms both claims or an abort that releases both.

Start each comparison with empty calendars. Give both crews all-or-nothing writes. Let them both check free and insert separate complete bookings. Overlay their actor claims. Next let the crews take turns. Each transaction checks every overlapping claim on the stage and actor before saving both reservations. Choose Dock or Cedar to go first. Display the interval that blocks the other crew, then rerun both orders with Dock at 17:30–17:55. The local model allows back-to-back bookings with zero travel time.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
