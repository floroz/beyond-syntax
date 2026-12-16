# Count tracks, credits and invited writers

Generate `Exercise.tsx` next to this prompt. Read [Joins, grouping and counts](../../lesson.mdx) around `id="catalog-totals"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**When tables meet, how many times should each item count?**

## Interactive experience · Assemble the catalog and the guest list

Restore the four tracks and three credits. Start from releases or published tracks. Only when starting from releases, let the reader choose whether to check publication during the match or filter afterward. Attach individual credits or credit counts grouped by track. Keep unmatched rows with a blank for the missing partner.

Fold the rows by release. For the track total, count all rows or only present track IDs. For credits, count present writers or add the grouped counts. Expand any total to check the contributing IDs against the reader's list. Highlight the lines of the optional query that would change. For invitations, return to the original credits on published tracks and set aside one invitation per writer ID. Use only the local catalog.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
