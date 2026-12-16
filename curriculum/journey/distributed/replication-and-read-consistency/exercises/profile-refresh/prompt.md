# Predict which city the refresh will show

Generate `Exercise.tsx` next to this prompt. Read [Replication and read consistency](../../lesson.mdx) around `id="profile-refresh"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**Which reads can a copy serve, and how fresh must it be?**

## Interactive experience · Freeze a profile while East catches up

Put East's live Leeds profile above two numbered strips, *On disk* through 820 and *Applied* through 818. Mark the York instruction at 820. In the first run light up *Saved* as soon as East confirms 820 is on disk. The editor can refresh as soon as that notice appears.

Offer *Start refresh* and *Apply through 820*. Pin a copy of the profile and its position at the start of the query. Leave it beside East's live profile as East catches up. Ask which city will arrive before delivering the answer from the pinned copy. Allow another refresh once East catches up.

After the first result, rewind to change the order or make *Saved* wait for East to apply 820. Keep the refresh unavailable until the notice appears and show any extra wait on the save itself. This local sequence uses one log and fresh queries with no cache.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
