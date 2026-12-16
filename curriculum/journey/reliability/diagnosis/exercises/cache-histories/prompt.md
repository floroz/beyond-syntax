# Compare two histories behind the same screenshot

Generate `Exercise.tsx` next to this prompt. Read [Observability and diagnosis](../../lesson.mdx) around `id="cache-histories"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which observation could distinguish competing explanations?**

## Interactive experience · Give two identical screenshots different histories

Show two copies of the hiker's screenshot. Let the reader uncover only the chosen evidence on each. With send logging, both show 12:01:00. With cache logging, unfold the two local sequences from the table below, one action at a time. Show the entry currently stored beside each action. Connect the read to the store by trail, cache instance, request and revision.

After the comparison, expose both full histories. Try a store that checks a remembered minimum revision atomically. Replay each sequence and pause on P3's attempted store. Show the minimum known **then**, whether the cache accepts the page and what the hiker can read from it. These are two possible local replays. Neither fills gaps in the saved trace.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
