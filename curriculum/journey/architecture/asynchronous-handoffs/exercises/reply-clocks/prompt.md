# Compare the two clocks while the worker falls behind

Build the `reply-clocks` experiment in [Asynchronous handoffs](../../lesson.mdx). The reader has watched a portal commit a file and an email job together at 10 ms. Make the decision about closing the browser visible. Which clock gets faster when the portal hands off the receipt? Can a user leave while the job is stuck?

Compare waiting for provider acceptance with replying on commit. Keep a browser and an envelope on separate tracks for each design. Use one scale from upload to 510 ms throughout. Mark the 50 ms browser target, and print each time next to its event. Let the reader change worker pickup only, keeping the direct call as a visible reference. Move the acceptance marker as its time changes. If the worker stops, replace its acceptance time with Pending, remove the marker and identify the durable job a replacement can recover.

The file is already uploaded. The database commit takes 10 ms, the provider takes 100 ms and all other writes and replies take negligible time. The direct design shows Saved and acceptance together at 110 ms. The handoff always shows Saved at 10 ms. Start with immediate pickup and acceptance at 110 ms. Delay pickup by 400 ms and acceptance moves to 510 ms. Stop the worker before pickup and M7 remains untouched. Each change starts a fresh comparison.

Use labeled, reversible keyboard controls with visible selection and announce the results. At 320 px and desktop, verify that the two designs and times are readable together and the result is equally clear with reduced motion. Leave the worked answer in the lesson.
