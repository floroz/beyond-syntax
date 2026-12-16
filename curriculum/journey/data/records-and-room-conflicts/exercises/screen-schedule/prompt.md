# Find a free slot between screenings

Generate `Exercise.tsx` next to this prompt. Read [Tables, keys and constraints](../../lesson.mdx) around `id="screen-schedule"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What does one row represent, and which combinations are valid?**

## Interactive experience · Find a free slot on Monday's screens

Lay one proposed block over its screen's schedule. Let the reader record a decision for each ID, then test a unique start per screen, one showing per screen per day or a ban on overlapping times on the same screen. Compare the decisions side by side. For each disagreement, show the minutes the rule would allow the offers to share or the free slot it would refuse. Flag any existing rows that already break the chosen rule.

Switch to the overlap check. Extend each approved and proposed block with a labeled reset period of zero or 15 minutes. Keep the advertised end fixed. Step the start of 26 forward from 11:00 in five-minute increments, preserving its length. Find the first fit at or after 11:00 against Monday's three approvals. Each trial leaves that local list intact.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
