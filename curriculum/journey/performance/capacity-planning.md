# Capacity planning

Your discussion forum has room to grow. The database handles the evening rush, and you’d like one more month of traffic data before spending four months on an expansion.

In your last rehearsal, you had to start the database move over. If that happens again, can the old database keep serving the forum until the second attempt works?

## Put the work on a calendar

The four months already include time for one failed attempt.

| Work that has to happen in order | Time |
|---|---:|
| Build the changes | 2 months |
| Set up the new system and rehearse the move | 1 month |
| Investigate a failure and try again | 1 month |

The peak now costs **6,400 storage operations per second**. Opening one thread can cost several operations. This figure includes the moderators’ nightly digest, after moving some of its work earlier and making its busiest query cheaper. We’ve tested those savings together.

On an ordinary evening the forum passes a test at 12,000 operations per second. During required maintenance the highest passing rate is 9,600. To pass, at least 99% of requests must get the right answer within 100 ms of arrival, the complete digest must reach moderators by midnight and posts must survive the loss of one database machine. Higher rates tested during maintenance fail.

Maintenance can overlap the rush. Assume lower rates of the same mix pass too. A separate restore drill suggests that in six months the forum will hold so much data that bringing it back from backup will take longer than promised. The expansion addresses both problems.

**Can you wait a month if the peak grows by 8% each month? What about 12%?** Assume smooth compound growth and a steady mix of reads and posts. Try multiplying today’s peak by 1.08 or 1.12 four times for a start today, five times for a start next month. Which test result should you compare it with?

## The evening that matters

Use **9,600**. Until you can keep maintenance clear of the peak, the forum has to handle both together.

At 8%, next month’s peak is 6,912. A month later it’s about 7,465. Keep multiplying, rounding only for display. Once you know when demand reaches 9,600, subtract the four months of work to find the latest start. The last two columns use fractions of a month, worked out below.

| Growth | Month 3 (ops/s) | Month 4 (ops/s) | Month 5 (ops/s) | Reaches 9,600 | Time available to delay the start |
|---|---:|---:|---:|---:|---:|
| 8% | 8,062 | 8,707 | 9,404 | 5.27 months | 1.27 months |
| 12% | 8,992 | 10,071 | 11,279 | 3.58 months | −0.42 months |

The restore limit at six months comes later in both forecasts. At 8% you can wait a month, with about a quarter of a month to spare. At 12% even a start today leaves a gap of roughly **13 days** on a 30-day calendar.

If both forecasts are credible, I’d start now and arrange temporary relief before month 3.58. That ties up engineers earlier than we might need them. Waiting risks having to try the move a second time on a forum that’s already falling behind.

## An author agrees to a live Q&A

The author can make one evening exactly three months from now. Expect a peak **20% above** the ordinary forecast that night, with the same mix of work. The organisers say it barely changes the quarterly average.

Would you commit to the date if it falls on a maintenance night?

At 8% growth the forum needs about `6,400 × 1.08³ × 1.20 = 9,675` operations per second that evening, rounded. At 12% it needs about **10,790**. Both exceed the maintenance limit. Neither leaves time to finish a four-month expansion.

I’d first test moving maintenance. Both peaks fit the ordinary 12,000 run. Check the new maintenance window too, including the deadline for the maintenance itself. If it can’t move, consider staggering invitations before promising an opening time. At 12% the ordinary peak still catches up with the maintenance limit at month 3.58, even if the Q&A goes perfectly.

## Optional · What would buy those thirteen days?

Two engineers each find a way to save 300 operations per second today. One removes a repeated lookup from a fraction of page views. The other can shave a fixed 300 operations per second off a background scan, however large the forum gets. Assume either change can land immediately without delaying the expansion. For both proposals, start from the same month-four forecast before savings, `6,400 × 1.12⁴ ≈ 10,070.52` operations per second.

**Which saving would get you through month 4 at 12% growth, apart from the Q&A?**

- If the saving grows with page views, the new starting point is 6,100. Four months later that’s `6,100 × 1.12⁴ ≈ 9,598`. It fits by about two operations per second.
- For the fixed saving, subtract 300 after growing the original forecast. That gives `6,400 × 1.12⁴ − 300 ≈ 9,771`. It fails.

Working backwards, the highest starting peak that fits is `9,600 ÷ 1.12⁴ ≈ 6,100.97`, or 6,100 whole operations per second. I’d want a wider margin than that and another run with maintenance and the digest.

## Optional · Finding the fraction of a month

Each month multiplies the peak by the same factor. A logarithm tells you how many times you need to multiply to get from today’s demand to the limit.

```text
6,400 × (1 + growth)^months = 9,600
months = log(9,600 / 6,400) / log(1 + growth)
```

Try a much better query. Suppose the forum gets down to 5,000 today, growth holds at 8% and the event is covered. The storage limit moves out to **8.48 months**. How long could you spend deciding now?

The smaller query leaves the amount of data to restore unchanged. Recovery still hits its limit in six months. You have two months before a four-month project has to start. I’d review in one month with a month in hand.

Would moving the digest to a separate copy buy another month? Even if that took all the digest reads off the main database, you’d still have the same posts to restore. With the project still taking four months, I’d want a drill showing we can restore seven months’ worth of growth in time.

---

*Sources.* The [forecast method](../../../research/investigations/placement.md#how-much-time-can-be-spent-deciding) uses different figures. The [growth calculations](../../../research/extensions/review/performance.md#independent-checks-and-resulting-edits) are adapted to the forum. [Figma’s account](../../../research/investigations/placement.md#what-changed-at-figma) describes maintenance pressure and projected storage limits at different stages of growth. The forum’s forecasts and test results are invented.

[Performance and Scalability](README.md) · [Full sequence · Partial failure and timeouts →](../distributed/partial-failure-and-timeouts.md)
