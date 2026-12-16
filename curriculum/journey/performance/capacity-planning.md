# Capacity planning · Can the expansion wait until next month?

The desk's largest event begins selling rooms in three months. The database has spare capacity. Engineers would like another month to measure demand before committing to an expansion. A failed rehearsal could use up the same month.

The following figures are fictional. The desk has already combined a cheaper report query, a better start time and a larger protected writer. The morning peak now costs **6,400 storage operations per second**. This includes the noon report. A confirmation may require several storage operations.

The normal run passes at 12,000 operations per second. During required maintenance the highest tested passing rate is **9,600**. At that rate the desk still delivers a correct decision within 100 ms of arrival for at least 99% of all requests and finishes the complete report by noon. It preserves the same room constraints, durable acknowledgments and standby protection. Higher tested rates fail. Assume lower rates of the same mix pass too. Treat 9,600 as the planning limit whenever maintenance could coincide with the peak.

## Put a date on the decision

The next expansion takes two months to build, one to provision and rehearse, and one to investigate a failed attempt and try again. Those four months must run in sequence. The service must still carry the peak until the second attempt succeeds.

Sales offers two forecasts, 8% or 12% monthly growth, compounded smoothly. Both include ordinary event sales. Demand per booking and the traffic mix stay fixed. Separately, a restore drill projects that the time needed to bring the desk back will exceed its recovery target in **six months** if nothing changes. Assume the expansion addresses both limits.

**Make the calendar decision.** Can the team wait one month under each forecast? What number would you compare with the four months of work? Pick a point at which you'd need a temporary measure even if the team started today.

## Count the months you can actually use

Each month multiplies the previous month's peak by `1 + growth`. At 8%, month one needs 6,912 operations per second. Month two needs about 7,465. Keep multiplying until demand reaches 9,600. To find the fraction of a month, solve for the exponent.

```text
6,400 × (1 + growth)^months = 9,600
months = log(9,600 / 6,400) / log(1 + growth)
```

The growth forecasts give different amounts of room even though today's traffic occupies exactly two thirds of the maintenance limit.

| Monthly growth | Month 3 peak | Month 4 peak | Month 5 peak | First limit reached | Time left after four months of work |
|---|---:|---:|---:|---:|---:|
| 8% | 8,062 | 8,707 | 9,404 | 5.27 months | 1.27 months |
| 12% | 8,992 | 10,071 | 11,279 | 3.58 months | −0.42 months |

The six-month restore limit falls later in both cases. At 8%, waiting a month leaves about a quarter of a month for further surprises. At 12%, even starting now leaves a gap of about 13 days in a 30-day month. If both forecasts are credible, I'd begin preparation now and arrange temporary relief before month 3.58. That decision spends engineering time early. Waiting risks having no way to retry while the original service can still keep its promises.

At 12%, the present peak must fit under `9,600 / 1.12^4 ≈ 6,100.97` to carry the four-month plan. That allows at most **6,100 whole operations per second**. A sustained saving of 300 operations per second today barely clears that test if it grows proportionally with demand, takes no time away from the plan and survives a combined replay. If the saving stays fixed at 300 operations per second, month four needs `10,070.52 − 300 ≈ 9,771` and fails. Check which work actually grows before relying on the saving.

## Open the event calendar again

A sponsor adds an unforecast block of rooms at month 3. For one morning it adds **20%** to that day's peak. The sales team suggests averaging it across the quarter. Does that preserve your decision?

Even the slower forecast now needs about `6,400 × 1.08³ × 1.20 ≈ 9,675` operations per second that morning. At 12% it needs about 10,790. If maintenance must overlap, the planning limit arrives at month 3. A four-month expansion cannot help in time. Test moving maintenance if it can safely wait, or stagger the new block before accepting a fixed opening time. The normal 12,000 run leaves room for either forecast that morning if the workload matches. At 12%, moving that one window still leaves the ordinary maintenance problem at month 3.58. Verify the rescheduled maintenance window too. Delaying a required job indefinitely buys fictitious capacity.

## Decide what to prepare

If measured savings take today's peak down to 5,000 and growth holds at 8%, the storage crossing moves to about 8.48 months. The restore limit now comes first at six months, assuming the same stored data and restore procedure. The team can revisit the plan in one month with a month still in hand. A successful restore rehearsal could change that answer again.

Running short of preparation time justifies starting work. The desk may still be able to keep one writer. A copy serving the report might buy enough time on one writer. Before counting that saving, decide how recent the report must be, measure the load of keeping the copy current and replay what happens when the copy falls behind.

*Evidence.* The [forecast comparison](../../../research/investigations/placement.md#how-much-time-can-be-spent-deciding) uses a separate set of figures. The [Figma account](../../../research/investigations/placement.md#what-changed-at-figma) distinguishes an earlier opportunity to resize from a later forecast involving maintenance and write limits. Neither provides a growth forecast for this venue.

[Performance and Scalability](README.md) · [Next, which work can safely move? →](../distributed/README.md)
