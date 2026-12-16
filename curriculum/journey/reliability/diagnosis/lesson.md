# Observability and diagnosis

A ranger closes the Ridge Trail after a footbridge washes out. The park app says *Closed · revision 67*. A minute later a hiker opens the trail page and sees *Open · revision 66*. The hiker sends you a screenshot. You refresh the page. It says *Closed*.

The database saved the closure before the hiker opened the page. Nobody reopened the trail. While you investigate, staff can check the current status directly with the ranger before letting anyone through. A line starts to form.

## One minute until the records expire

The ordinary log says the hiker's request succeeded in 22 ms. A support code in the screenshot lets you retrieve a detailed record of the work behind that request. It expires in a minute. You have time to save that record or run a fresh test against every server.

The app can reuse an earlier answer from a **cache**, read from a database copy still catching up, or ask the database that recorded the closure. Even that last database can give an ongoing operation the same view it saw earlier.

**Save the original request or test every server? Which question could your choice answer? Give two explanations for the screenshot that a successful refresh could leave open.**

<details>
<summary>Interactive experience · Spend the last minute of a support code</summary>

Put the screenshot beside the 22 ms log entry. The reader can save the request under the code or refresh the fleet. Advance the clock only on that choice. A refresh returns *Closed · 67* everywhere in this scripted case and the code expires. Offer a clearly labeled replay from before the decision. Keep the ranger check active throughout.

Saving the request opens the example trace below. Place the cache and database reads on the same app-server clock. Step to the reply, pin the read that could have supplied it, then reveal any outstanding work. Compare the selected revision and arrival time with the reply. The browser replays the five records locally, including work that finishes after the server sends the page.

</details>

A refresh tells us what a new visitor might see. Both an old cache entry and a delayed copy could have caught up before we tested. I'd spend the minute saving the **trace**, the record that connects work across the service for one request.

## Two reads, one reply

On paper, draw a line at the instant the app finishes sending its answer. The app can reuse a saved page while a second lookup prepares a fresh one for the next visitor. All times below come from the app server.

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

The log budget will stretch to recording when the ranger's app **sent** the removal, or the sequence of actions on the cache that answered. Both of the following imagined histories start with P3 reading *Open · 66* just before the ranger saves the closure and sends the removal at 12:01:00. P3 finishes building its page at 12:01:30. The hiker asks at 12:02:00.

**Choose what to record. How would you tell a late removal from an older request putting the page back? Which repair would you try first in each case?**

<details>
<summary>Interactive experience · Give two identical screenshots different histories</summary>

Show two copies of the hiker's screenshot. Let the reader uncover only the chosen evidence on each. With send logging, both show 12:01:00. With cache logging, unfold the two local sequences from the table below, one action at a time. Show the entry currently stored beside each action. Connect the read to the store by trail, cache instance, request and revision.

After the comparison, expose both full histories. Try a store that checks a remembered minimum revision atomically. Replay each sequence and pause on P3's attempted store. Show the minimum known **then**, whether the cache accepts the page and what the hiker can read from it. These are two possible local replays. Neither fills gaps in the saved trace.

</details>

Cover either column and see whether the other distinguishes the two cases.

| Removal sent by ranger's app | Actions on the cache that answered, in local order |
|---|---|
| 12:01:00 | Store P3's 66, serve 66 to the hiker, process removal for 67 |
| 12:01:00 | Process removal for 67, store P3's 66, serve 66 to the hiker |

I'd record the order in which the cache processes removals and stores replies. Include the trail, revision, request ID and cache instance. That lets you connect the hiker's read to P3 and the ranger's edit without relying on clocks on different machines to agree.

In the first case, investigate delivery. Even a cache that remembers every removal can't act on one still in transit. In the second, pause P3, process the removal and then release P3. Have the cache remember a minimum revision of 67 after clearing the entry. Checking that minimum and storing the page must happen in one step. Otherwise a removal can slip between the check and the write. With the check in place P3 can't refill the entry, and the next visitor needs a fresh lookup.

This is the practical test of **observability** here. Can you tell which of two different repairs to try from the records the system leaves behind?

## Optional · A different trace

This time the cache misses. The database supplies *Open · 66* in 18 ms. You can see that the database connection opened before the ranger closed the trail. What else do you need?

- **Which database answered?** A copy could have saved the closure to disk without applying it to the records a query can see. Check how far it had applied changes at the time of the read.
- **When did the query choose its view?** Even on the original database, several reads can use one fixed view called a **snapshot**. A connection opened before the closure could still take a fresh snapshot afterward. Look for the step that fixed the view.

For a delayed copy, wait for the closure to be applied before taking a fresh snapshot. For an older snapshot on the original, start a fresh read there. If all you have is a successful refresh, the original cause remains unknown. Reproducing a failure shows it's possible.

---

*Sources.* The trail, traces and times are invented. The [three histories of a stale read](../../../../research/review/placement.md#0508--three-histories-and-a-failed-remedy) and [diagnostic checks](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) are worked examples. The [database behavior and limits of the evidence](../../../../research/extensions/review/reliability.md#primary-passages-reopened) explain why each database history is possible.

[Reliability and Production Engineering](../README.md) · [Full sequence · Failure isolation and circuit breakers →](../failure-isolation/lesson.md)
