# Failover · Which standby can take bookings?

A broken link cuts the desk off from its primary database. Two of three controllers agree to move leadership to the other building. They can nominate a new writer. The booking records travel separately.

A clerk holds confirmation C granting exclusive use of West 2 from 10:00 until 11:00. The old primary issued C at position 805 for the last available room. The two replacement candidates follow the same history so far.

| Candidate | Last change saved to disk | Last change visible to queries | Sustained bookings per minute with desk reads running |
|---|---:|---:|---:|
| North | 805 | 803 | 18 |
| South | 804 | 804 | 35 |

The desk expects 24 bookings per minute. Each new confirmation must survive the loss of either remaining machine. You cannot yet reach the old primary or prove it has stopped accepting work.

**Pick the first answer to give the desk.** Open South, promote North immediately, offer a verified current list, or hold the affected room decisions. What could each faster answer get wrong?

## Follow one claim through the copies

South is fast enough but can offer C's room again. North has the bytes for C. Until it applies them, a query there can also show the room free. Even after it catches up, 805 is only the latest change you *know about*. The original writer could commit 806 through another route. No controller vote here reads those bookings.

Hold the affected decisions, including claims that the current list is complete. A clerk may report that C was issued, with current status pending verification. The hold costs time and generates repeat calls. Record them under the same request identities.

At 08:40 the storage team establishes that the old writer cannot commit again, even over an existing connection. Its complete log ends at 805. Both candidates have now applied every change through 805. You verify their booking records against that log. The team can make either one the sole writer and require a durable copy on its peer before acknowledging. The table's capacity measurements include that protection.

Now choose South. At 35 per minute it can cover the expected 24 and has room for 11 extra per minute. Assume each repeat costs as much as a booking. With 55 repeats waiting and new traffic served first, the last repeat finishes five minutes later at steady rates. With repeats first, those 55 finish within two minutes but new callers wait. Either way the total queue drains in five minutes. Test the actual waiting times and the first confirmation followed by a list read on every enabled route. If the second machine fails, the promised two-copy protection disappears. Keep verified reads available while withholding new confirmations under that promise.

## Two people arrive with the same room

Change one fact. While isolated, the old primary and South each confirmed West 2 for 10:00–11:00 to different customers. South's log has a higher final number. East 1 uses separate staff and inventory, has no disputed changes and now meets the operating checks above.

Which records should survive? Preserve both histories back to their last shared change and both confirmations. Freeze every request overlapping the disputed hour. A 10:45–11:15 request conflicts. An 11:00–12:00 request can proceed if the rest of the schedule is verified and no remedy needs that hour. A database uniqueness check can reject the second import without resolving a single customer claim. Have the venue lead contact both parties before 10:00 and arrange a remedy. East 1 can reopen. Add a shared instructor to both rooms and East's independence needs proving again.

*Evidence.* These machines and bookings are invented. The [GitHub incident review](../../../research/review/histories.md#recovery) distinguishes controller election from surviving application changes. It does not report this pair of competing confirmations.

[Reliability](README.md) · [Next, every replica agrees on a deletion →](disaster-recovery.md)
