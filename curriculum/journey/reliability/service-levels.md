# Service levels and monitoring

You type SAVE10 at checkout and tap *Apply*. The button changes to *Checking…* straight away. Three seconds later, the total drops by ten euros.

The checkout team sees a response time of 80 milliseconds. Its clock starts when the server receives your request and stops when it sends back “Got it.” You spent three seconds wondering whether to tap again. Both clocks work. Which one would you put on the team's dashboard?

## Settle the price

The checkout team agrees to show a correct price or a correct explanation for declining a code **within one second of the first tap**, at least **99%** of the time. This morning's report covers valid submissions from 08:00 to 08:30. A well-formed code that expired yesterday still deserves an answer. “We're too busy” leaves the price unsettled.

A separate record on shoppers' devices shows 200 distinct submissions. The last deadline has passed. Every request the application accepted got an immediate acknowledgment.

| What the shopper saw | Submissions |
|---|---:|
| The right discount within one second | 177 |
| A correct explanation of why the code didn't apply, within one second | 19 |
| *Checking…* followed by the right discount after three seconds | 2 |
| *Try again later* because the queue was full | 1 |
| *Checking…* followed by a gap in our records | 1 |

**Can you call the result now, or does it depend on that last shopper?** Suppose they tapped three more times with the same code and basket. How many chances did the team have to meet its promise to them?

There are 196 verified successes out of 200, or **98%**. The target allows two misses. We already have three. Even if the missing record turns up and shows a timely answer, 197 out of 200 gives us only 98.5%.

The shopper who tapped four times gave us one decision to make. Keep one identifier and the original start time through all four attempts. Count the attempts separately when measuring the load on checkout. Changing the basket and asking for a new price starts a fresh clock.

## What to put on the dashboard

The fraction we measured is a **service level indicator**. The target, including the population and time window, is a **service level objective**. I'd put the fraction beside the counts of late, refused and unknown outcomes. Keep the 80 ms measurement too. A slow acknowledgment would help us narrow down where shoppers are waiting.

Match each first tap to the first definitive answer displayed. Check it against the basket and promotion rules in force at the time. A missing display record could mean the shopper closed the page or the reporting code broke. Check what happened to that basket, even on a day when the score passes. If we also lose records of first taps, we need another way to check the count of 200.

Tomorrow, 198 shoppers get correct answers on time. Two others use the same single-use code and both complete their purchases with the discount. Even counting both as failures, we hit 99%. Would you let checkout keep accepting that code? I'd suspend it and investigate both purchases. The team met its timing target and broke its promise to honor each single-use code only once.

## Optional · Move the boundary

Take two weeks starting on a Monday, with 100 submissions a day. Seven fail late on the first Sunday and seven early the next morning. Everything else works. **What will two Monday-to-Sunday reports show?**

Each week scores **693/700 = 99%**. A rolling seven days containing both bursts scores **686/700 = 98%**. Look at each affected day and you'll see 93%. Keep the agreed weekly report and a shorter view for people working through a sale.

The shop now offers a rebate after staff inspect a purchase. A prompt acknowledgment that the shop has safely recorded the claim may be exactly what shoppers need today. Measure that separately and follow each claim through to its eventual decision. To choose a deadline for instant discounts, look at repeat taps, abandoned baskets and later purchases as waiting times change. Someone who got an answer in 80 ms tells you little about how long they'd have waited.

---

*Sources.* The [checked counts](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) and [weekly comparison](../../../research/extensions/reliability.md#service-levels-and-monitoring) come from constructed examples adapted here for checkout. The linked search and video studies measured different kinds of waiting. Neither establishes this shop's one-second target.

[Reliability and Production Engineering](README.md) · [Full sequence · Paging and incident response →](paging.md) · [Route map](../month.md#week-4--operating-and-recovering-a-service) · [Short route · Failure isolation and circuit breakers →](failure-isolation.md)
