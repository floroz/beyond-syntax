# Paging and incident response

A taxi driver gets an offer for a pickup at the station. By the time the phone lights up, the offer has expired. It's the only offer the dispatch service sent in the last minute. Should someone get out of bed?

A **page** interrupts the engineer on call. A ticket can wait until morning. In this invented dispatch system, the engineer can switch to a spare group of computers that sends offers through a working route. Both groups must check the same live dispatch record so a driver can't accept a ride someone else has already taken.

A page at the end of minute 1 gives the engineer all of minute 2 to make the switch. It saves any offers that would have arrived late from minute 3 onward. Nothing rescues an expired offer.

## Try a rule on four nights

The numbers come from drivers' phones and show how many offers would expire before display **without a switch**. On the quiet night, offers go out only in minutes 1, 3 and 5. Separately, a gauge shows every sending computer busy in minute 1 on nights A and C. It never shows that again.

| Night | Minute 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| A · Station rush | 0 | 0 | 0 | 0 | 0 | 0 |
| B · Brief stall | 2 | 0 | 0 | 0 | 0 | 0 |
| C · Persistent stall | 1 | 1 | 1 | 1 | 1 | 1 |
| D · Quiet | 1 | 0 | 1 | 0 | 1 | 0 |

**Which rule would you trust tonight?** Page when every computer is busy, on the first expired offer, or after two consecutive minutes with expiries. Read from left to right with at most one page per night. Count the offers saved and the interruptions that save none.

On C, all three rules eventually wake someone. The first two catch minute 1 and save four offers. Waiting for minute 2 pushes the switch back a minute, saving three.

D makes the bigger difference. Every offer expires. The gaps between offers keep resetting the consecutive-minute rule. Paging on the first expiry saves the next two.

| Trigger | Nights paged | Offers saved | Pages that saved none |
|---|---|---:|---:|
| All computers busy | A, C | 4 | 1 |
| First expiry | B, C, D | 6 | 1 |
| Consecutive bad minutes | C | 3 | 0 |

I'd take the first expiry if three more timely offers justify two extra interruptions. Could we keep the protection and get more sleep by waiting for two expiries within five minutes? B has two in its first minute. C triggers in minute 2, D in minute 3. That's still **three pages**, now for **four saves**.

## Answer the phone

A useful page might say “Station offers expired before display from 01:12. Check the spare route and divert a few offers.” Verify the spare can see current assignments. Watch display times on real phones and spare capacity before shifting more. Stop if both groups are straining the same database. Give dispatch a time for the next update and put someone in charge of finding drivers for the missed pickups.

What if the phones go silent? Check whether any offers went out and whether the reporting system itself is working. Send a scheduled test to a dedicated device, isolated from real rides. Count it separately. A working test phone in town can still miss a failure confined to the station.

## Optional · A slower response

In a separate simulation of six ten-minute periods, a switch takes **two full minutes** after a page. Paging on the first expiry saves 20 offers. Two expiries in five minutes save 19 and spare one fruitless page. Now the trade is one interruption for one offer.

Here the busy signal trips when at least 90% of sending computers are busy. With two minutes to switch it also saves 20 offers. Look at one of the six periods. The busy signal trips in minute 1. Four offers expire each minute from 3 through 8. **If the switch takes four minutes, how many offers does each signal save in that period?**

The early warning saves minutes 6 through 8, or **12 offers**. Paging on the first expiry saves only minute 8, or **four**. Across all six periods the busy signal saves 12 to seven for the first expiry. All its benefit came from that one early warning.

Measure how long it takes to reach someone, diagnose the fault and finish the switch. For a daily burst that ends before help can arrive, assign work during the day to handle tomorrow's burst.

---

*Sources.* The [four-night exercise](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) and [six-episode replay](../../../research/extensions/reliability.md#paging-policy) adapt different invented workloads. During [Slack's 2021 outage](../../../research/investigations/capacity.md#a-decision-with-incomplete-information), usual alerts and dashboards were unavailable. Test that the page itself can get through.

[Reliability and Production Engineering](README.md) · [Full sequence · Observability and diagnosis →](diagnosis.md)
