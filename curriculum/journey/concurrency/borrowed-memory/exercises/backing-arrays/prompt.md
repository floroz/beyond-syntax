# Measure the storage held by depot codes

Generate `Exercise.tsx` next to this prompt. Read [Borrowed memory and retention](../../lesson.mdx) around `id="backing-arrays"`. Use the scenario, decision and worked answer there to help the reader explain this question in their own words.

**How long will a value stay valid, and what will it keep alive?**

## Interactive experience · Zoom out from the depot codes

Begin with 50 four-letter windows. Zoom out to reveal one backing array per window and trace the queue's references. Let the reader replace the views with independent copies. Mark an array eligible for collection only when its last reference disappears.

Restore the views, add a second set of references from the auditor and repeat. Keep separate totals for code payload and eligible backing storage. Compute reachability in the browser from the diagram alone, without sampling process memory or predicting collection.

## Implementation and checks

- Default-export a React component accepting `{ onOutcome: () => void }`. Call `onOutcome()` when the reader sees a meaningful consequence of their action. Mounting the component or selecting an option alone earns no progress.
- Run locally in the browser with deterministic results. Keep the decision open to replay. Show what changed and why, without a score.
- Make the controls keyboard accessible and usable on small screens. Provide text for visual results and an equivalent reduced-motion path.
- Verify the worked outcome and a changed condition against the lesson. Leave the essay and other exercises intact.
