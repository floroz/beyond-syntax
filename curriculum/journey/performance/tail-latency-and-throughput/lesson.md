# Tail latency and throughput

The results of a speedrunning tournament go live. Two hundred players each want to know one thing. *Where did I finish?*

You tried a new version of the leaderboard before the tournament. In a one-second test, the old version answered 143 queries. The new one answered 184. Even the number your team uses to track slow replies fell from 4 milliseconds to 2.

There’s a curious gap in the test log. The first request went out at 0 ms. The second went out at **85 ms**.

## What happened during those 85 milliseconds?

By the time the results go live, the standings are final. The broadcast team needs a graphic showing the top ten within a second. At least 99% of players should get their correct rank within 50 ms of asking.

Each version answers one player at a time, in order. The old version takes 4 ms per player and builds the graphic on a separate machine in 80 ms. The new one takes just 2 ms per player, but spends the first 80 ms building the graphic on the same machine. Nobody gets a rank until it’s done. Ignore other costs.

Which clock tells the story of the tournament?

- **Benchmark.** The script asks at zero, waits for its reply, then spends 3 ms preparing the next query. It stops sending at 1,000 ms and follows every query to completion.
- **Tournament.** A different player asks every 5 ms from 0 through 995 ms. Each has a personal deadline, 50 ms after asking. A reply exactly on the deadline counts.

**Pick a version to release. You owe 198 players a timely rank.** Before you commit, run the new version on both clocks. How many requests are waiting just before 80 ms? Mark the third player’s deadline and see where their reply lands.

<details>
<summary>Interactive experience · Race the benchmark against the players</summary>

Show both release choices and their costs. After a provisional pick, run the new version on aligned benchmark and tournament clocks. Step to *Just before 80*, *First reply* and *Next send*. Link script replies to later sends through preparation. Keep tournament arrivals fixed.

Pin player 3 through waiting, service and sorting. Sort each run’s latencies separately, marking the first position covering 99%. Keep the times and positions readable. Compare both releases against the tournament’s rank and graphic deadlines. Let the reader reconsider.

Run these fictional schedules in the browser. Each rank starts when both player and machine are ready. Keep a revisitable event list and reset both clocks together.

</details>

## At the 80 ms mark

The script has one request waiting. It gets an answer at 82 ms, then spends 3 ms preparing the next query. That accounts for every millisecond of the gap in the log.

The tournament has **16**, from 0 through 75 ms. One more arrives at 80 ms, just as the first player gets a turn.

| Player | Asked at | Answered at | Time from asking to answer |
|---|---:|---:|---:|
| 1 | 0 ms | 82 ms | 82 ms |
| 2 | 5 ms | 84 ms | 79 ms |
| 3 | 10 ms | 86 ms | 76 ms |
| 11 | 50 ms | 102 ms | 52 ms |
| 12 | 55 ms | 104 ms | 49 ms |

Player 3 asked at 10 ms and needed a reply by 60. At that point the machine still had another 20 ms of work on the graphic alone. The player spends 74 ms waiting and 2 ms getting a rank. The whole 76 ms is their **latency**. While there’s a queue, answers come 2 ms apart and players arrive 5 ms apart. Each player spends 3 ms less than the one before. The first eleven miss the deadline.

The old version has time to spare between players. Everyone gets a rank in 4 ms.

## How can the slow replies look so good?

Every request here gets a reply. Sort the latencies, shortest first. Multiply the number of requests by 0.99 and round up. That’s how many have to be on time. The latency at that position is the **99th percentile**, or **p99**, using this counting rule. It tells us about the slow end of the list, the **tail**.

After the first 82 ms reply, the script sends every 5 ms from 85 through 995 ms. That gives the new version 183 more queries, each answered in 2 ms. Position 183 of 184 is the second slowest. It’s **2 ms**. In the tournament, position 198 of 200 is the third slowest. We’ve met that player. It’s **76 ms**.

**Throughput** counts how much work finishes per unit of time. Here’s the full second, with every rank checked against the standings.

| Tournament | Ranks returned | p99 | Within 50 ms | Late | Refused | Still waiting at 1 s |
|---|---:|---:|---:|---:|---:|---:|
| Old | 200 | 4 ms | 200 | 0 | 0 | 0 |
| New | 200 | 76 ms | 189 | 11 | 0 | 0 |

Both graphics arrive at 80 ms. Both versions return 200 ranks per second. We need 198 on time. I’d keep the old version for this tournament.

For a real release, match requests recorded at the edge of the site to starts and replies by ID. The script issued 16 fewer requests overall, and it shifted the times of the ones it did issue. Adding 16 entries to the results afterward can’t tell you how the server would have handled that queue.

## Can we give up the extra machine?

Suppose you can pause work on the graphic halfway through and resume from the same standings at no cost. Run the first half from 0 to 40 ms. The broadcast team would like the graphic as soon as possible.

**Would you start the second 40 ms pass at 50 ms or 500 ms?** Count how many ranks you can return between passes. When did the oldest player still waiting at the start of the second pass ask for a rank? Follow that player through to a reply.

<details>
<summary>Interactive experience · Cut the broadcast graphic in two</summary>

On a fresh tournament timeline, offer one uninterrupted block or two 40 ms passes with the second beginning at 50 or 500 ms. Keep total graphic work fixed. Pause just as the second pass begins, after any reply and arrival at that instant. Trace the oldest waiting player against their own deadline. Compare the number of timely ranks, longest latency and graphic’s ready time across runs. Use the same local calculation with free pause and resume. Reset restores the single block.

</details>

Resume at 50 ms and only five players have had a turn. Player 6 asked at 25 ms and gets a reply at 92 ms. That’s **67 ms**. Each following player gains 3 ms, so players 6 through 11 miss out. The graphic is ready at 90 ms, but only 194 ranks arrive on time.

Wait until 500 ms and the first queue has long since cleared. The oldest player waiting has just arrived. Their reply takes **42 ms**, matching the first player for the longest wait. All 200 make it and the graphic is ready at 540 ms. I’d try this version if the graphics code can really yield halfway through.

## What if the next request needs the previous reply?

A broadcaster walks the standings one page at a time. Each page supplies the key needed to fetch the next. Assume fetching a page costs the server the same as looking up one rank. The broadcaster spends 3 ms processing each reply and wants as many pages as possible in a second, with at least 99% arriving within 50 ms of asking. Nobody else is waiting.

Which of the two clocks would you trust now? Go back to the uninterrupted graphic. The key makes each send depend on the previous reply, just as it did in the script. It starts queries every 7 ms on the old version, from 0 through 994 ms. On the new one it starts at 0, then every 5 ms from 85 through 995 ms. The new version delivers **183 of 184** pages on time, above 99%, against 143 of 143. I’d take the extra pages if the broadcaster can tolerate that first pause.

A real site might have both kinds of traffic. Let new visitors arrive on their own schedule. Make each visitor’s next page wait for the key.

---

*Sources.* The [arrival experiment](../../../../research/investigations/measurement.md#transfer-test--a-generator-that-waits-for-replies) uses a different schedule. The [one-second replay and split pause](../../../../research/extensions/review/performance.md#independent-checks-and-resulting-edits) supply the calculations adapted here. The tournament is fictional and the timings are simulated.

[Performance and Scalability](../README.md) · [Route map](../../month.md#week-3--measuring-waits-and-reasoning-across-machines) · [Full sequence and short route · Worker and connection pools →](../worker-and-connection-pools/lesson.md)
