# Count affected signups before the rollout stops

Generate `Exercise.tsx` next to this prompt. Read [Staged deployment](../../lesson.mdx) around `id="rollout-stop"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What does a small release tell you about a wider rollout?**

## Interactive experience · Draw the stopping minute on the signup sheet

Use the ten-by-ten sheet above. Set a switch minute or hold position 1 alone for the entire run. Reveal each row in turn, marking who used each version and which messages were wrong. Draw the alert at the row's end and outline the next full row as “stopping.” Keep the previous routing during that row and move everyone back to the old sender afterward.

Pin a run and change just the defect to immediate failure for every new-version signup. Compare the affected names and counts on the two local sheets. Selecting a name shows its minute, language, route and outcome.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
