# Observability and diagnosis

A ranger closes the Ridge Trail after a footbridge washes out. The park app says *Closed · revision 67*. A minute later a hiker opens the trail page and sees *Open · revision 66*. The hiker sends you a screenshot. You refresh the page. It says *Closed*.

In this fictional incident the database saved the closure before the hiker opened the page. The trail has one history and nobody reopened it. While you investigate, staff can check the current status directly with the ranger before letting anyone through. A line starts to form.

## One minute until the records expire

The ordinary log says the hiker's request succeeded in 22 ms. A detailed record of the work behind it will expire in a minute. You have time to save that record or run a fresh test against every server.

The app can reuse a saved answer from a **cache**, read from a database copy still catching up, or ask the database that recorded the closure. Even that last database can give an ongoing transaction the same view it saw earlier.

**Which evidence would you keep? What would convince you to bypass the cache, and what would make you leave it alone?**

I'd save the original record. All three routes could give the right answer now. A **trace** connects the work different parts of a service did for one request. Start with the hiker's request identifier and find the step that supplied revision 66. A database query in the trace could have been preparing a newer answer for the next visitor.

## Who put *Open* back?

The trace shows a database query that read *Closed · 67*. Check its timing. It finished **after** the app sent the hiker *Open · 66*. That query was running in the background to refresh the page. The response itself came from a cache entry that identifies the earlier request that filled it. You find that request's trace and the cache's record of when it processed the instruction to discard the old answer.

Read the events in order. **What will the cache contain after the third event?**

1. A visitor's request reads *Open · 66* and starts assembling a trail page.
2. The ranger saves *Closed · 67*. The cache gets the instruction to discard the old page and empties the entry.
3. The first request finishes assembling its page and saves it in the empty space.

The cache holds *Open · 66*. The instruction to discard it arrived too early. Waiting for a database copy to catch up won't dislodge that page.

For now, bypass this cache for trail status and request a fresh view from the database that takes edits. Watch the extra load. Keep the entrance check in place. A trail can close between a fresh lookup and a hiker reaching the gate.

## Make the failure happen on purpose

Pause a request carrying 66. Process the instruction to discard anything older than 67, then evict the ordinary entry to free space. Let the request resume. Can it put 66 back?

To reject it, the cache needs to remember the minimum revision even after the page is gone, for as long as an older request could still finish. Check the revision and store the page in one indivisible operation. Otherwise the closure can arrive between those two steps. This repair still leaves a gap while the instruction is in transit.

## Optional · Two other screenshots that look identical

In each case the cache was bypassed. Decide what to change before asking for the status again.

- **A copy answered.** It had saved the closure to disk. When the query chose which records it could see, the copy had applied changes only through 66.
- **The original database answered.** A long-running transaction had already read revision 66. It keeps that view, called a **snapshot**, for every subsequent read.

For the copy, wait until it has applied 67 before taking a fresh snapshot, or use another current source with enough capacity. For the long-running transaction, end the old read and start a fresh one. Record when the database chose its view. A transaction can begin before the closure and choose its view afterward.

If the hiker's trace is gone and all you have is a successful refresh, the cause remains unknown. Add the missing records and check that you can follow a deliberately delayed page all the way to a visitor's screen.

---

*Sources.* The trail incident adapts [three constructed histories of a stale read](../../../research/review/placement.md#0508--three-histories-and-a-failed-remedy). The [database behavior and limits of the evidence](../../../research/extensions/review/reliability.md#primary-passages-reopened) explain why each history is possible.

[Reliability and Production Engineering](README.md) · [Full sequence · Failure isolation and circuit breakers →](failure-isolation.md)
