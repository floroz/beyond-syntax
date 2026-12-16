# Show what disappears when a process exits

Build the illustration at `invoice-processes` in [Process and service boundaries](../../lesson.mdx). The reader knows that an invoicing application can run its web server and background renderer in one process or in two. Compare the same two invoices in both setups. Keep the release policy identical.

Draw a browser and a paper-fed PDF renderer. Enclose each running process with a solid outline. Give each setup a ledger outside its process outlines, representing its own separate database. Keep the first row in place throughout. Show the company logo on the row, identify which invoice was saved and leave its PDF waiting.

1. Start after the web server saves invoice 1 and its PDF request together.
2. Carry a copy of the golden logo up from each ledger to its renderer.
3. On the fatal error, remove the contents of each failed process, leaving a broken outline and an explicit stopped state. Only the separate web server stays alive and connected.
4. Send invoice 2 to both web servers before any restart. Show it turned away on the left and traveling into the ledger on the right. End with a failed save and one waiting PDF versus a successful save and two waiting PDFs.

Use the shared Sequence controls and a text description for each event. No choice is required. Test pause during a transfer, replay, keyboard steps in both directions and the settled frames with reduced motion. Stack the two setups on narrow screens. At 320 px keep both setups visible together when stepping. Use the gap between the connectors for the database label so the two ledger rows stay legible in a shorter scene. Check the two outlines, the logo and both ledger rows. The example assumes one web server, a surviving database and no automatic restart during the comparison.
