# Service levels and monitoring

A shopper taps *Apply* on a €50 basket. The code is SAVE10. An engineer looking at the same purchase sees an 80 ms response. The shopper remembers waiting long enough to wonder about tapping again.

The checkout team promises a correct price or a correct explanation for declining the code **within one second of the first tap**, at least **99%** of the time. A well-formed code that expired yesterday still deserves an answer. “We're too busy” leaves the price unsettled.

## Which clock would you publish?

Here's the shopper's receipt from a checkout rehearsal. The server takes 80 ms from receiving the request to replying “Got it.” At that instant the screen still says *€50 · Checking…*. The screen changes to *€40 · Applied* three seconds after the tap.

**Choose the two events that start and stop your measurement. What could you tell the shopper at the end of the 80 ms interval?**

<details>
<summary>Interactive experience · Put a stopwatch on the receipt</summary>

Open a single receipt with four selectable events in order. Show the first tap, server receipt, acknowledgment and displayed price. Selecting two events draws a bracket and replays the price visible at each end. Mark the one-second deadline relative to the tap even when the bracket moves.

Keep the 80 ms server interval on its own strip. We don't know where it falls relative to the deadline. Show “interval unknown” for pairs that would require a delay we never measured. In this replay the screen says *€50 · Checking…* from the tap until the price changes at three seconds.

</details>

The server can tell the shopper it received the request. The shopper still can't tell whether to pay €50 or €40. For this promise I'd time the first tap through the first definitive answer displayed, then check that answer against the basket and promotion rules in force at the time. Keep the server clock too. It can help locate the wait.

## Who gets into the morning report?

A separate device record captures every first tap from 08:00 to 08:30. All 200 valid submissions have passed their deadlines. The server acknowledged every request it accepted immediately.

| What the shopper saw | Submissions |
|---|---:|
| The right discount within one second | 177 |
| A correct explanation of why the code didn't apply, within one second | 19 |
| *Checking…* followed by the right discount after three seconds | 2 |
| *Try again later* because the queue was full | 1 |
| *Checking…* followed by a gap in our records | 1 |

The last shopper tapped three more times with the same code and basket. The server team offers a report covering only baskets with an accepted request. That leaves out just the shopper who saw *Try again later*.

**Decide what to count. Would you call the morning a miss before finding the last shopper's result? Write down the best and worst scores the missing record permits.**

<details>
<summary>Interactive experience · Rebuild the morning from 200 baskets</summary>

Group the 200 first taps by outcome. Let the reader decide which groups kept the promise, which missed and which need more evidence. Show the resulting fraction alongside the shopper's screen for each group. Keep four taps on the unknown basket under one identifier. We have no timestamps for the retries.

Switch to baskets with an accepted request and move the excluded basket to a visible margin. Compare the two denominators. In each report try a timely, correct display for the missing record, then a late one. Mark the count required to reach 99% and show the unrounded fraction beside it. Undo either assumption to recover the original evidence.

</details>

Add the 177 prompt discounts and 19 prompt explanations. That gives 196 verified successes out of 200, or **98%**. The target allows two misses. We already have three. Even if the missing record turns up and shows a timely answer, 197 out of 200 gives us only 98.5%. Filtering to accepted requests would hide the shopper who got turned away.

Even the best result on the server team's report is **197/199**. That rounds to 99% on a dashboard showing whole percentages. Multiply 199 by 0.99 and you get 197.01. You need 198 successes.

The shopper who tapped four times gave us one decision to make. Keep one identifier and the original start time through all four attempts. Restarting the clock would reward the service for making someone ask again. Count attempts separately when measuring load. Changing the basket and asking for a new price starts a fresh clock.

## What to put on the dashboard

The fraction we measured is a **service level indicator**. The target, including the population and time window, is a **service level objective**. I'd put the fraction beside the counts of late, refused and unknown outcomes.

A missing display record could mean the shopper closed the page or the reporting code broke. Investigate that basket even though the verdict is settled. If first taps can disappear too, we need another way to check the count of 200.

Tomorrow's report shows 198 timely, correct answers out of 200. The other two shoppers used the same single-use code on separate orders. Both got the discount and a receipt saying *GIFT42 · redeemed*. **What would you suspend?**

I'd suspend that code and investigate both purchases. Even counting both as failures, the team met its 99% target. The two receipts expose a separate promise the shop broke.

## Optional · Move the boundary

Take two weeks starting on a Monday, with 100 submissions a day. Seven fail late on the first Sunday and seven early the next morning. Everything else works. **What will two Monday-to-Sunday reports show?**

Each week scores **693/700 = 99%**. A rolling seven days containing both bursts scores **686/700 = 98%**. Look at each affected day and you'll see 93%. Keep the agreed weekly report and a shorter view for people working through a sale.

The shop now offers a rebate after staff inspect a purchase. A prompt acknowledgment that the shop has safely recorded the claim may be exactly what shoppers need today. Measure that separately and follow each claim through to its eventual decision. To choose a deadline for instant discounts, look at repeat taps, abandoned baskets and later purchases as waiting times change. Someone who got an answer in 80 ms tells you little about how long they'd have waited.

---

*Sources.* The [checked counts](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) and [weekly comparison](../../../../research/extensions/reliability.md#service-levels-and-monitoring) come from constructed examples adapted here for checkout. The linked search and video studies measured different kinds of waiting. Neither establishes this shop's one-second target.

[Reliability and Production Engineering](../README.md) · [Full sequence · Paging and incident response →](../paging/lesson.md) · [Route map](../../month.md#week-4--operating-and-recovering-a-service) · [Short route · Failure isolation and circuit breakers →](../failure-isolation/lesson.md)
