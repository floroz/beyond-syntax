# Redundancy and failover

A drummer has an email promising the band exclusive use of the River Stage for soundcheck from 10:00 to 11:00. The festival app shows that hour free. Another band wants it.

A network link just failed. The app can't reach the main database that assigns stages. Two of the three computers that choose a replacement agree the job should move to a different building. The stage schedules travel there separately.

Keeping extra copies gives you **redundancy**. Putting one of those copies in charge when the original fails is **failover**. Which copy would you trust with the next soundcheck?

## Look for the drummer's hour

The original database assigned the band its hour at change 805. Both spare databases follow the same numbered history so far. A spare saves a change to disk before it applies the change to the schedule people can see.

| Spare | Saved to disk through | Visible on the schedule through | Schedule changes per minute with normal lookups running |
|---|---:|---:|---:|
| North | 805 | 803 | 18 |
| South | 804 | 804 | 35 |

Across all the festival sites the app expects 24 changes a minute. Every new assignment must survive the loss of either remaining machine. You can't yet tell whether the original database is still accepting changes from people who can reach it.

**Can you assign the hour, publish a verified current schedule, or only report what the drummer's email proves?** Decide what each spare might get wrong.

South can handle the traffic and has no record of the band. North has the record, yet a lookup can still show the hour free. Even after North applies 805, the old database could have accepted a later change through another connection. The vote that chose a building never examined a single stage assignment.

I'd tell the second band that the hour was granted and its current status is under review. Hold affected changes and keep repeat requests under their original identifiers. People will call back while you're checking.

## Now you have the last change

The storage team proves the original database can no longer accept changes, even over existing connections. Its complete history ends at 805. Both spares have now applied every change through 805 and their schedules match that history.

Either spare can take sole control and wait for its partner to save each new change to disk before confirming. The measured rates above include that wait. **Which would you put in charge? If 55 repeat requests are waiting, when will the line clear?**

Choose South. At steady rates, serving new requests first leaves **35 − 24 = 11** places a minute for repeats. If each repeat costs as much as a new change, the last of the 55 finishes in five minutes. Serve repeats first and they finish within two minutes while newcomers wait. The whole line still takes five minutes to clear.

Measure actual waits. Make a change and check the resulting schedule through every route people use. If the second machine fails, keep verified lookups going while withholding new confirmations that require two durable copies.

## Optional · Two bands turn up

Change the history. During the split the original and South each promised the River Stage to a different band for 10:00–11:00. South has the higher final change number. The Hill Stage has separate staff and equipment, a verified schedule and all the operating checks above.

**What can you still offer at 10:45? What about 11:00?**

Preserve both histories from their last shared change and keep both promises visible. A database rule that rejects overlapping entries could throw away one band's evidence. Give the festival producer both contacts and time to arrange a remedy before 10:00.

A 10:45–11:15 soundcheck overlaps the dispute. An 11:00 start can go ahead if the later schedule is verified and the remedy doesn't need that time. The Hill Stage can run independently. Give both stages the same sound engineer and you'll need to check that person's schedule too.

---

*Sources.* The [GitHub incident analysis](../../../research/review/histories.md#recovery) describes a real leadership decision with application changes still missing. The competing stage assignments and [queue calculation](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) are invented. The [conditions for reopening](../../../research/investigations/recovery.md#what-can-reopen-while-the-dispute-remains) explain the checks used here.

[Reliability and Production Engineering](README.md) · [Full sequence · Disaster recovery →](disaster-recovery.md)
