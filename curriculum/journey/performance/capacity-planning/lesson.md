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

**Could you wait a month? Would starting today be enough?** Try 8% monthly growth, then 12%. We don’t know how likely either forecast is. Assume smooth compound growth, 30-day months and a steady mix of reads and posts.

On paper, draw four boxes for the work and mark the restore limit at month six. Multiply today’s peak by 1.08 or 1.12 once per month. Circle the last evening on the old database for each booking. Which test result would you compare with those two peaks?

<details>
<summary>Interactive experience · Book four months before the first limit</summary>

Open a calendar at today’s 6,400 operations/s. Mark both tested rates, the possibility of maintenance during the rush and the month-six restore limit. Let the reader book a start today or next month. Keep build, rehearsal and retry visible inside one four-month block. Ask which passing rate the old system needs to stay under while maintenance can overlap the peak.

Overlay the two growth curves on the booking. Step to *Last evening on the old system*, *First limit* and *Latest start*. Trace four months backwards from each forecast’s first constraint, extending the calendar before today when needed. Label the time available or exposed in months and days, and keep the forecast values readable at each step.

Calculate these fictional scenarios in the browser from the original peak and compound factors. Use 30-day months, round only displayed values and keep the two forecasts separate. Reset clears the booking.

</details>

## The evening that matters

Use **9,600**. Until you can keep maintenance clear of the peak, the forum has to handle both together. The old database may still be serving traffic on the last evening of the retry month.

At 8%, next month’s peak is 6,912. A month later it’s about 7,465. Keep multiplying and the end of month five comes in at about 9,404. You can wait a month. At 12%, even month four needs about 10,071.

| Growth | Peak reaches 9,600 | Latest start for four months of work |
|---|---:|---:|
| 8% | Month 5.27 | Month 1.27 |
| 12% | Month 3.58 | About 13 days ago |

The restore limit at six months comes later in both forecasts. Subtract the four months of work from the date demand reaches 9,600. The optional calculation below gives the fractions of a month. At 8% a month of waiting leaves about a quarter of a month to spare. At 12% starting today still leaves **roughly 13 days** beyond the tested rate. That’s the point where our tests stop supporting the promise. They can’t predict the evening of the first missed reply.

If both forecasts are credible, I’d start now and arrange temporary relief before month 3.58. That ties up engineers earlier than we might need them. Waiting risks a second attempt at the move while the forum is already falling behind.

## An author agrees to a live Q&A

The author can make one evening exactly three months from now. Expect a peak **20% above** the ordinary forecast that night, with the same mix of work. The organisers say it barely changes the quarterly average.

**Would you commit to the date if it falls on a maintenance night?** Try moving maintenance to the following evening, when there’s no event. What changes about the expansion date?

<details>
<summary>Interactive experience · Move maintenance one evening</summary>

Open a fresh calendar at month three with the event and maintenance on the same evening. Magnify that evening and its neighbour. Choose whether to move maintenance. Leave the event spike fixed as the applicable tested limit changes on both evenings. Show each forecast’s peak beside that evening’s test and flag the maintenance completion deadline as unknown.

Use the same local growth calculation at months 3 and 3 + 1/30, multiplying only the event peak by 1.20. Zoom back out to the recurring maintenance constraint. Keep both evenings’ numbers visible for comparison and reset to the overlap.

</details>

At 8% growth the forum needs about `6,400 × 1.08³ × 1.20 = 9,675` operations per second that evening, rounded. At 12% it needs about **10,790**. Both exceed the maintenance limit. Neither leaves time to finish a four-month expansion.

Both event peaks fit the ordinary 12,000 run. The next evening, even the faster forecast is about **9,026** operations per second, within 9,600. I’d check the deadline for the maintenance itself before confirming the move. If it can’t move, consider staggering invitations. At 12% the ordinary peak still catches up with the maintenance limit at month 3.58, even if the Q&A goes perfectly.

## Optional · What would buy those thirteen days?

Two engineers each find a way to save 300 operations per second today. One removes a repeated lookup from a fraction of page views. The other can shave a fixed 300 operations per second off a background scan, however large the forum gets. Assume either change can land immediately without delaying the expansion.

**Which saving would get you through month four at 12% growth, apart from the Q&A?** Start with the same forecast before savings, `6,400 × 1.12⁴ ≈ 10,070.52`. Does the saving come off before or after the multiplication?

<details>
<summary>Interactive experience · Follow the same saving through four months</summary>

Start a fresh comparison at 12% with the expansion booked today and no event. Choose the lookup or scan change. Mark the 300 operations/s saved today in both forecasts, then step month by month. Draw the amount removed between the original and revised peaks. Keep the two month-four results beside the maintenance limit and show the remaining margin to two decimals.

Compute from unrounded inputs locally. Grow the lookup saving with page views and hold the scan saving fixed. Let the reader return to today and switch proposals. Ask which test they would repeat before relying on the smaller margin.

</details>

- If the saving grows with page views, the new starting point is 6,100. Four months later that’s `6,100 × 1.12⁴ ≈ 9,598`. It fits by less than two operations per second.
- For the fixed saving, subtract 300 after growing the original forecast. That gives `6,400 × 1.12⁴ − 300 ≈ 9,771`. It exceeds the limit.

Working backwards, the highest starting peak that fits is `9,600 ÷ 1.12⁴ ≈ 6,100.97`, or 6,100 whole operations per second. I’d want a wider margin and another run with maintenance, the digest and the revised query mix together.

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

*Sources.* The [forecast method](../../../../research/investigations/placement.md#how-much-time-can-be-spent-deciding) uses different figures. The [growth calculations](../../../../research/extensions/review/performance.md#independent-checks-and-resulting-edits) are adapted to the forum. [Figma’s account](../../../../research/investigations/placement.md#what-changed-at-figma) describes maintenance pressure and projected storage limits at different stages of growth. The forum’s forecasts and test results are invented.

[Performance and Scalability](../README.md) · [Full sequence · Partial failure and timeouts →](../../distributed/partial-failure-and-timeouts/lesson.md)
