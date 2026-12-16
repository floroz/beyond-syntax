# Partition keys and sharding · Will a second writer help?

Monday's booking rush coincides with the occupancy report. Engineers propose hashing the room number to choose a database. North Hall has rooms A and B, which share one instructor. Every taught session in either room must claim that instructor and a room together. Different halls have independent staff and rooms. Each booking stays in one hall. A confirmation must reserve both resources exclusively from the start until the end. A receipt only promises a decision.

## Decide which change to try

What would you do first if the report accounts for most storage reads? What if deleting years of expired records causes the disruption? Now assume those problems are solved and confirmed bookings alone still require more write capacity than one protected database can deliver.

Pick a key for that last case. Draw where the desk will check A, B and their instructor when two confirmations for the same hour arrive together. Decide whether both writers can safely work with only their local records.

## Follow one approval

A **read replica** copies changes. An eligible report can use it, subject to the report's freshness limit. The primary still accepts every booking. Try this if moving the report actually removes enough of the limiting work. Include the load when a lagging replica sends reports back to the primary.

A **local partition** divides a table into parts on the same database. For example, retiring an entire expired period can replace many individual deletions if the retention rules allow it. Try a 23:30–00:30 booking followed by a 00:15 start in the same room. Separate checks in each start-date partition miss 15 minutes of overlap. Dropping yesterday’s part at midnight would also discard a live claim. One option is to keep live claims together and partition only finished history. There is still one writer.

A **shard** gives a subset of records a writer of its own. If A and B go to separate writers, each can approve a free room correctly and both can promise the same instructor. If each copy starts empty, writer one can confirm A from 14:00 to 15:00 and writer two can confirm B from 14:30 to 15:30. Copying the calendars afterward exposes the double promise too late. Either arrange a shared decision across owners or place the whole hall together. With the assumptions above I'd try the hall key first. The remaining question is whether any actual assignment fits.

## Place the halls yourself

Use one peak minute. After cheaper changes, three halls need 60 units each of the same limiting resource. Each writer can safely provide 100 units per minute with recovery protection in place. Treat costs as additive and indivisible per hall. This is a paper exercise. Can you draw a working map on two writers? How about three?

Two writers offer 200 units against a demand of 180. Yet at least two halls must share one writer. That writer needs 120. Three writers can take one apiece at 60. Hashing only chooses a placement, so check the resulting map even with three writers.

Two quick checks can reject proposals before you draw them. Someone must carry the largest hall. Someone must carry at least the average load per writer. The larger of those two numbers is a lower bound. Here it was 90 for two writers, below 100. The failed placement shows why passing both checks is only a start.

## Change the distribution

Next season a single hall needs 115 units out of a total 240. A proposal adds a fourth writer. The average is now 60. What would have to change to help this hall?

All 115 units still land together. Moving the hall whole cannot solve that. A larger protected writer might. If the hall actually has two wings with independent staff, try a wing key and measure each wing's work in the **same** minute. A floating instructor shared by both wings would reopen the approval problem. Splitting a schedule by day has a similar trap for overnight sessions.

## Make the case for staying

Suppose a corrected report and a larger protected database together handle the forecast peak within the deadline, including maintenance and fallback. Keep the single writer while that margin covers the next review and time to make a safe move. Measure the combined change once. The same report work can appear in both an index saving and a replica saving.

Reopen the split if the remaining write load outgrows that margin or if halls must survive one another's database failures. For that second goal, check whether a shared router or worker pool can still stall every hall. Price routing, cross-hall reports, temporary copy space, recovery and the next move. A hall key that fits today gives you a candidate to test. Carry the original mix of bookings and reports into the performance work before committing to a move.

*Evidence.* The halls and service obligations are fictional. The [placement models](../../../research/knowledge/sharding.md#can-this-layout-possibly-work) and [independent recomputation](../../../research/review/placement.md#independent-recomputation) supply the numerical examples. [Alternatives on one writer](../../../research/investigations/placement.md#hold-the-promise-fixed) distinguish the changes above.

[Data Systems](README.md) · [Next, which work is late? →](../performance/README.md)
