# Show where the break rule lives

In [Module boundaries and coupling](../../lesson.mdx), the reader has just traced two copies of a TypeScript comparison. A12 finished at 15:00 and starts again at 15:17. Both callers preview that same later shift against one saved shift. Neither saves a row. Replay a change to the minimum from 15 minutes to 20 in two designs.

Draw **Timecard module** above **Form** and **Importer**. Give each caller its own recognizable window or sheet. Keep the places, names and the 17-minute test case fixed. Yellow slips identify the code that owns the minimum. Indigo labels identify the data a caller receives.

1. With `getHours()`, the module supplies saved shifts. Each caller has its own **15 min rule** and returns **All clear**.
2. Update the form’s rule to **20 min**. Its result changes to **Short break**. Leave the importer’s 15 and **All clear** visible.
3. Rewind to 15. Move the decision into `checkBreaks()` in the timecard module. Both callers get **No findings** and give the all clear.
4. Change only the module’s rule to **20 min**. Carry a finding down each path. On arrival both callers show **1 finding** and **Short break**. They never receive or compare the new minimum.

Use shared sequence playback. Keep controls steady and keyboard operable. Make every caption explain the edit, owner and outcome without the drawing or color. Reduced motion and manual stepping show each settled frame. Inspect both designs at 320 px and desktop, including pause, restart and delivery timing.
