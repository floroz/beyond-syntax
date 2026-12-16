# Show the work that survives an early reply

Build the explanation at `outbox-route` in [Asynchronous handoffs](../../lesson.mdx). The reader has met a portal with one database transaction, a waiting browser, a worker and a mail provider. Show exactly what *Saved* means and how the portal later learns that it can stop trying to send the receipt.

Draw one database drawer above a browser and a mail provider. Use the same tax document in the browser and the drawer. Give the mail job a stable ID, M7. Leave the drawer in view throughout. Keep the two paths spatially separate. Use the shared Sequence controls and labels, paper, indigo and a warm yellow for the receipt.

1. At 0 ms the browser has uploaded Tax.pdf. Neither record is permanent.
2. At 10 ms put the document and pending mail row into the drawer together. No frame should suggest the document committed first.
3. At 10 ms the browser gets *Saved*. The mail row is still pending.
4. Send a copy via the worker. At 110 ms the mail provider accepts and issues #81. The portal still has a pending row. Show acceptance, never inbox delivery.
5. Return confirmation to the drawer. Only now change the row to done with #81. Leave both the saved file and the browser reply intact.

These are ordered events, with time for the reply, worker pickup and subsequent database writes ignored. Separate events at the same clock reading for clarity. This is the successful path. Keep the proof gap visible on its own step.

Verify autoplay on entry, pause in flight, keyboard stepping and replay. Reduced motion must show each settled frame with no wait. Check the same readable labels, states and event descriptions at 320 px and desktop widths.
