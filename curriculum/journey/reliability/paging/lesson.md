# Paging and incident response

A taxi driver gets an offer for a pickup at the station. By the time the phone lights up, the offer has expired. It's the only offer the dispatch service sent in the last minute. Should someone get out of bed?

A **page** interrupts the engineer on call. A ticket can wait until morning. In this invented dispatch system, the engineer can switch to a spare group of computers that sends offers through a working route. Both groups must check the same live dispatch record so a driver can't accept a ride someone else has already taken.

A page at the end of minute 1 gives the engineer all of minute 2 to make the switch. It saves any offers that would have arrived late from minute 3 onward. Nothing rescues an expired offer.

## Try a rule on four nights

The phone shows whether an offer arrived before it expired. A separate gauge shows every sending computer busy in minute 1 on nights A and C, then never again. Dispatch has verified that the spare route works and sees current assignments. You can page at most once per night.

**Set tonight's rule before seeing the rest of the shifts.** Page when every computer is busy, on the first expired offer, or after two consecutive minutes with expiries. What would make an extra interruption worth it?

<details>
<summary>Interactive experience · Wake the engineer on four different nights</summary>

Start with a driver's phone, the busy gauge and a reminder that switching takes one full minute. Choose a rule, then advance four covered strips together, one minute at a time. Use the fixed histories below in the browser. Label quiet gaps on D “no offer” and other zeroes “on time.”

Mark a ringing phone at the end of the triggering minute and bracket the whole switching minute. Starting in the following minute, place each rescued delivery beside its original expiry. Leave the original counts readable. Selecting a minute explains whether the engineer could have helped yet.

Rewind and run a second rule on the same strips. Pair the results by night, including pages, rescues and interruptions with no rescue. Let the reader point to the particular offers that justified a wake-up.

</details>

The table shows expiries **without a switch**. D has no offers at all in minutes 2, 4 and 6. Every other zero means offers arrived on time.

On paper, circle the minute that triggers a page and cross out the following minute while the engineer switches routes. Total the expiries to the right of that pair. Those are the offers you save. Try a second rule on the same nights and mark which drivers benefit from the extra wake-ups.

| Night | Minute 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| A · Station rush | 0 | 0 | 0 | 0 | 0 | 0 |
| B · Brief stall | 2 | 0 | 0 | 0 | 0 | 0 |
| C · Persistent stall | 1 | 1 | 1 | 1 | 1 | 1 |
| D · Quiet | 1 | 0 | 1 | 0 | 1 | 0 |

On C, all three rules eventually wake someone. The busy gauge and the first expiry both trigger in minute 1. They save minutes 3 through 6. Waiting for the second bad minute saves only 4 through 6.

On D, every offer expires. The gaps keep resetting the consecutive-minute rule. Paging on the first expiry saves minutes 3 and 5. On B, the same rule wakes someone after the entire problem has passed.

Would you trade **two extra wake-ups for three more timely offers**? That's the move from consecutive minutes to first expiry. One interruption on C saves three offers under the stricter rule. Three interruptions on B, C and D save six under the faster rule. The busy gauge wakes someone on A and C for four saves, all on C.

I'd take the first expiry if those station pickups justify the two interruptions. Waiting for two expiries within five minutes sounds like a compromise. Try it on B. Both expiries happen in minute 1, so you still wake someone. C now triggers in minute 2 and D in minute 3. That's still three pages, now for four saves. Before adopting a rule, replay it over enough shifts to include longer stalls and quieter stations.

## Answer the phone

A useful page might say “Station offers expired before display from 01:12. Check the spare route and divert a few offers.” Verify the spare can see current assignments. Watch display times on real phones and spare capacity before shifting more. Stop if both groups are straining the same database. Give dispatch a time for the next update and put someone in charge of finding drivers for the missed pickups.

What if the phones go silent? Check whether any offers went out and whether the reporting system itself is working. Send a scheduled test to a dedicated device, isolated from real rides. Count it separately. A working test phone in town can still miss a failure confined to the station.

## Optional · A slower response

In a separate simulation of six ten-minute periods, a switch takes **two full minutes** after a page. Paging on the first expiry saves 20 offers. Two expiries in five minutes save 19 and spare one fruitless page. Now the trade is one interruption for one offer.

Here the busy signal trips when at least 90% of sending computers are busy. With two minutes to switch it also saves 20 offers. Look at one of the six periods. The busy signal trips in minute 1. Four offers expire each minute from 3 through 8. **If the switch takes four minutes, how many offers does each signal save in that period?**

Draw a new strip. After a warning in minute 1 the switch occupies minutes 2 through 5. After an expiry in minute 3 it occupies 4 through 7. The early warning saves minutes 6 through 8, or **12 offers**. Paging on the first expiry saves only minute 8, or **four**. Across all six periods the busy signal saves 12 to seven for the first expiry. All its benefit came from that one early warning.

Measure how long it takes to reach someone, diagnose the fault and finish the switch. For a daily burst that ends before help can arrive, assign work during the day to handle tomorrow's burst.

---

*Sources.* The [four-night exercise](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) and [six-episode replay](../../../../research/extensions/reliability.md#paging-policy) adapt different invented workloads. During [Slack's 2021 outage](../../../../research/investigations/capacity.md#a-decision-with-incomplete-information), usual alerts and dashboards were unavailable. Test that the page itself can get through.

[Reliability and Production Engineering](../README.md) · [Full sequence · Observability and diagnosis →](../diagnosis/lesson.md)
