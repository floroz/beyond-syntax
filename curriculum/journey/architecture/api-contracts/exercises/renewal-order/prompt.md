# Decide which July request goes first

Generate `Exercise.tsx` next to this prompt. Read [API contracts](../../lesson.mdx) around `id="renewal-order"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which result does a successful response guarantee?**

## Interactive experience · Put two decisions on the noon clock

Give July and August their own rows on a billing calendar. At 12:02 switch the request between *next unpaid* and *July*. Trace the selected month through billing to the result on the phone. Leave the other month's status visible.

Reset to just before noon. Queue the two July operations and let the reader choose which one billing processes first. Step through each write and the resulting statement. With *Lose reply* selected, cover the phone's result with *Checking July renewal*. Allow a lookup before billing saves the decision and another afterward. Each reads only the entry under the caller's reference. Keep billing's history visible alongside the phone.

Run this fictional ordering policy locally. A replay restores the original schedule and clears both the reference history and the phone.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
