# Observability · Why did a cancellation vanish?

At 08:31 Jo cancels West 2. The reply says “Cancelled, revision 42.” At 08:32 the desk opens the list and sees Jo booked at revision 41. At 08:33 you refresh it. Jo disappears.

The revisions belong to one room on a single, unbroken history. No later edit restored the booking. For now the desk can verify a name against the current writer before admitting anyone. That costs a clerk a call each time.

## You have one minute of detailed records

The ordinary request log says only that the list returned successfully in 22 ms. You can save the trace for the original list request or run a detailed test against every server now. Which would you keep? Name one finding that would make you leave the cache alone and one that would justify bypassing it.

## Reconstruct the answer that reached the clerk

Save the trace. A **trace** connects the work performed for a request across processes. Match the clerk's request ID to the room, returned revision and source of the answer. Follow the branch that supplied the result. A database query in the same trace might have been refreshing the cache for the *next* caller.

Suppose you find these events in order.

1. An earlier list request reads 41 and starts preparing a cache entry.
2. The cancellation commits 42. A message tells the cache to discard its previous entry.
3. The earlier request finishes preparing 41 and puts it in the empty cache.
4. The desk request returns that entry. It makes no database call.

Bypass this cache for verified lists while measuring the added load on the writer. Waiting for a standby to catch up cannot remove that entry. Clearing it once can work today and fail again tomorrow.

To test a repair, pause a fill carrying 41, process the invalidation for 42, evict the ordinary entry, then release the fill. The cache must remember the newest invalidation long enough to reject 41. Compare the revision and publish the entry in one indivisible step. Otherwise a cancellation can slip between the check and the write. A message still in transit leaves a different gap. For a list that must be current, verify against the authority when issuing it and account for changes before use.

## Trade records with the next shift

Try naming the smallest useful intervention for each replacement trace before reading on.

- **A.** Cache bypassed. The answering standby had persisted the cancellation log entry. At the instant it chose the rows visible to the query, it had applied changes only through 41.
- **B.** Cache bypassed. The writer itself answered. This transaction had already read the list at 41 and keeps the same view for every read.

For A, wait for that standby to apply 42 and take a fresh view, or use a sufficiently current route with capacity. For B, end the old read and begin a fresh one. More replicas cannot advance a frozen view. A transaction that merely *began* early might have chosen its view later. Record when it actually did.

If all you kept was the successful refresh, all three stories still fit. Report the cause as unknown. Add the missing observations and verify that a deliberately delayed fill can be followed from start to reply.

*Evidence.* This shift is fictional. The [review of three stale reads](../../../research/review/placement.md#0508--three-histories-and-a-failed-remedy) checks each mechanism and the limits of each remedy.

[Reliability](README.md) · [Next, payment calls occupy the desk →](failure-isolation.md)
