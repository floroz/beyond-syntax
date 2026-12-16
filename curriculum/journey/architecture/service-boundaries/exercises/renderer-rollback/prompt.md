# Read queued jobs after a rollback

Generate `Exercise.tsx` next to this prompt. Read [Process and service boundaries](../../lesson.mdx) around `id="renderer-rollback"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What would a separate process or an independent release buy?**

## Interactive experience · Read the jobs a rollback left behind

Place the three saved instructions beside the renderer. Show one logo name for 83 and 85 and two names in the list for 84. Switch between the original reader, a list-only reader and one that accepts either form. Step through the jobs and underline the field each reader looks for. Leave unreadable jobs in place with the missing field named. Rewind to the same three local records whenever the reader changes.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
