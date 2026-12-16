# Schedule two benches on one cable

Generate `Exercise.tsx` next to this prompt. Read [Transactions and isolation](../../lesson.mdx) around `id="cable-bookings"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What can concurrent changes do to a rule that spans rows?**

## Interactive experience · Schedule two benches on one cable

Set two blank bench calendars beside a single meter socket. Choose which scheduler checks first, then whether to finish its work or switch desks. Each check pins a copy of the committed runs visible to that desk. Base the approval on that copy alone. Show the proposed run and approval together in pencil until commit makes them final or rollback removes both.

Align the completed calendars on a common clock. Select any minute to see the IDs promised the cable. Each claim ends the instant its run ends. Save that result beside two fresh trials in which one desk finishes before the other starts. A busy meter leaves the submission pending. Compare the sets of green lights. The browser tracks only these requests, their fixed views and the stated rules for conflicting changes.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
