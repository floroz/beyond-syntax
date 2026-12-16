# Observability and diagnosis

A ranger closes the Ridge Trail after a footbridge washes out. The park app says *Closed · revision 67*. A minute later a hiker opens the trail page and sees *Open · revision 66*. The hiker sends you a screenshot. You refresh the page. It says *Closed*.

The database saved the closure before the hiker opened the page. Nobody reopened the trail. While you investigate, staff can check the current status directly with the ranger before letting anyone through. A line starts to form.

## One minute until the records expire

The ordinary log says the hiker's request succeeded in 22 ms. A support code in the screenshot lets you retrieve a detailed record of the work behind that request. It expires in a minute. You have time to save that record or run a fresh test against every server.

The app can reuse an earlier answer from a **cache**, read from a database copy still catching up, or ask the database that recorded the closure. Even that last database can give an ongoing operation the same view it saw earlier.

**Which evidence would you keep? Give two explanations for the screenshot that a successful refresh couldn't distinguish.**

I'd save the original record. Both an old cache entry and a delayed copy could have caught up before you refreshed. A **trace** connects the work different parts of a service did for one request.

## Two reads, one reply

Here's what ran under that code. All times are measured at the app server from the start of the request. The page can use a saved answer while a second lookup prepares a fresh one for the next visitor.

| Time | Recorded event |
|---:|---|
| 0 ms | Start Ridge Trail page. |
| 2 ms | Ask the cache and start a database lookup. |
| 4 ms | Cache returns *Open · 66*. Entry created by request P3. |
| 22 ms | Finish sending *Open · 66* to the hiker. |
| 29 ms | Database returns *Closed · 67*. |

A colleague wants to wait for the database copy to catch up. **Which result could have supplied the hiker's page? Does this trace prove the cache ignored an instruction to discard revision 66?**

The database answer came seven milliseconds too late to make the page. Of the two reads, only the cache could have supplied it. I'd bypass this cache for trail status and request a fresh view from the database that takes edits. Watch the extra load. Keep the entrance check in place. A trail can close between a fresh lookup and a hiker reaching the gate.

But we still haven't seen the cache ignore anything. Perhaps the instruction hadn't reached it yet. Or perhaps it arrived, the cache cleared the entry and an older request put it back.

## What should you record next time?

You have room for one more kind of record. A teammate suggests logging when the ranger's app **sent** the instruction to clear the entry. Could the same send time fit both explanations?

Imagine sending it at 12:01:00, the moment the ranger saved the closure. Request P3 read *Open* just before that and finished building its page at 12:01:30. The hiker arrived at 12:02:00.

| When the cache processed the instruction | When it stored P3's page | What the hiker saw |
|---|---|---|
| 12:02:10 | 12:01:30 | Open |
| 12:01:05 | 12:01:30 | Open |

I'd record the order in which the cache itself processes removals and stores replies. Include the trail, revision, request ID and which copy of the cache took the action. That lets you connect the hiker's read to P3 and the ranger's edit without relying on clocks on different machines to agree.

In the first case, investigate delivery of the instruction. In the second, reproduce the order by pausing P3, processing the removal and then releasing P3. The cache needs to remember the minimum revision, 67, even when the entry is gone. Have it check that minimum and store the page in one step. Otherwise a removal can slip between the check and the write. That repair alone leaves the first case open.

This is the practical test of **observability** here. Can you tell which of two different repairs to try from the records the system leaves behind?

## Optional · A different trace

This time the cache misses. The database supplies *Open · 66* in 18 ms. You can see that the database connection opened before the ranger closed the trail. What else do you need?

- **Which database answered?** A copy could have saved the closure to disk without applying it to the records a query can see. Check how far it had applied changes at the time of the read.
- **When did the query choose its view?** Even on the original database, several reads can use one fixed view called a **snapshot**. A connection opened before the closure could still take a fresh snapshot afterward. Look for the step that fixed the view.

For a delayed copy, wait for the closure to be applied before taking a fresh snapshot. For an older snapshot on the original, start a fresh read there. If all you have is a successful refresh, the original cause remains unknown. Reproducing a failure shows it's possible.

---

*Sources.* The trail, traces and times are invented. The [three histories of a stale read](../../../research/review/placement.md#0508--three-histories-and-a-failed-remedy) and [diagnostic checks](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) are worked examples. The [database behavior and limits of the evidence](../../../research/extensions/review/reliability.md#primary-passages-reopened) explain why each database history is possible.

[Reliability and Production Engineering](README.md) · [Full sequence · Failure isolation and circuit breakers →](failure-isolation.md)
