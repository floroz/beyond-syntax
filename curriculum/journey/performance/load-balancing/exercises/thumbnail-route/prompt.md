# Route the fourth thumbnail

Generate `Exercise.tsx` next to this prompt. Read [Load balancing](../../lesson.mdx) around `id="thumbnail-route"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What can a routing policy change about completion times?**

## Interactive experience · Send the fourth thumbnail to a machine

Freeze the gallery at click 4. Keep the sheet pinned above the thumbnails. Beside each machine put the image it’s resizing and its waiting images. Link them to a single line of database saves. Label every image with its origin and deadline, keeping those labels as it changes hands.

Choose A or B, then step through *Resize starts*, *Save starts* and *Displayed* for preview 4. Compare both paths against second 8. Isolate these first four clicks for this decision. Compute the fictional queue locally in the browser using the durations and tie rule above. Keep the times beside the thumbnail and offer a return to click 4.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
