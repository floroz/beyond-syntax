# What can Dock learn from silence?

Create a no-props `Illustration.tsx` here for the two-phase commit section of [Cross-shard transactions](../../lesson.mdx). The reader knows that the actor’s diary lives at Cedar, Dock owns the stage and a prepared writer has durably promised to finish. Use two parallel runs of one Friday booking on otherwise empty calendars.

Keep Dock’s stage at the top, the coordinator’s saved decision in the middle and Cedar’s actor diary below. Draw the stage as a film slate and the diary as a bound page. In one run both prepare and send Yes. In the other Cedar never prepares and the coordinator chooses Abort after a timeout. Reveal a saved Commit or Abort only after the votes. Deliver each decision to Cedar but interrupt the link to Dock. Even after ten minutes the Dock records must look identical. When Dock recovers the decision, mark both claims booked on the left and both free on the right.

Use Sequence with descriptions, stable captions, replay and reduced-motion stepping. Preserve the difference between the coordinator’s knowledge and Dock’s. Keep two runs side by side on a 320 px screen. No clock duration implies a safe local timeout for a prepared writer.
