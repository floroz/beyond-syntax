# Match incoming deliveries to build jobs

Generate `Exercise.tsx` next to this prompt. Read [Webhook acknowledgments](../../lesson.mdx) around `id="build-queue"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What does a successful response let an event sender forget?**

## Interactive experience · Sort the release desk's incoming mail

Seed the browser's receipt book and build queue with the first delivery. Select a queue rule, then admit each envelope in order. Link its event ID to the receipt found or inserted and its chosen key to the corresponding job. Show which push each job actually covers. Commit both lookups and any new rows together.

Let the reader finish the first job before admitting the next envelope. Preserve its result whenever a delivery finds that job. Restart from the initial pair of records to compare queue rules.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
