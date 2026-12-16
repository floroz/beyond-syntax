# Choose a restore point for the studio

Generate `Exercise.tsx` next to this prompt. Read [Disaster recovery](../../lesson.mdx) around `id="studio-restore"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which state should a restore recover, and how long will it take?**

## Interactive experience · Wind back one copy of the studio

Keep the live workspace at 08:05 beside a protected restore. Turn off outward actions on the restore. Step its local history through the five rows above or pick a time directly. Preview a full replacement without applying it. Each step runs three checks in view. Can the architect open the staircase model? Is the roof measurement current? Can the former contractor still get in?

Move across 08:02 in both directions. Keep a written change list beside the checks so the reader can identify exactly which event would undo a wanted result. This drill assumes complete replay and an attachment stored with the design.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
