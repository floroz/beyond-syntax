# Test two routing rules over twelve clicks

Generate `Exercise.tsx` next to this prompt. Read [Load balancing](../../lesson.mdx) around `id="gallery-deadlines"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**What can a routing policy change about completion times?**

## Interactive experience · Replay twelve clicks against the sheet deadline

Lay out two copies of the gallery on the same clock, one per rule. Start with the sheet on slow A. At each click, finish any saves and resizes and show each machine’s outstanding replies by image number. Pause at click 4 for the reader to predict the dispatch before revealing it. Let the reader jump to *First different dispatch*, *Sheet ready to save* and *Sheet due*. Follow an image across both runs by selecting its number.

Change saves from one to three seconds. Redraw both histories from zero, aligning the shared storage rows at second 20. Mark how many complete saves can fit before the sheet must start. Let the reader compare the deadline of the first rerouted preview with its actual display time. Keep a list of dispatches, save order and timely previews. Use the same local queue rules through the last save, with a reset to one-second saves.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
