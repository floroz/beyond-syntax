# Fencing stale writers

The 17:26 to Bath has moved to platform 4. A message telling passengers to go to platform 2 is still making its way to the departures board.

Your station has just switched control of the board from one computer to another. The old computer sent the message while it was in charge. The new one knows about platform 4. If the board flashes up *Platform 2* for thirty seconds, people will start walking.

The board starts with no platform showing for Bath. The station wants a simple rule. **Once the handover is complete, the old computer must never be able to put a new message on the board.**

## What should the board remember?

Each time a computer wins control, it gets a signed grant with a higher number. The old computer has grant 16. Round 17 had no winner. The new computer has grant 18. Only a winner gets a valid grant.

The board remembers the highest grant it has seen on a message. The last update came from grant 15. The proposal is to accept any valid grant at least that high and save the new maximum along with the change to the board. The board does both in one operation that survives a restart.

Declare the handover complete as soon as the new computer wins. Each computer sends just one update for Bath.

**Pause the new computer. Deliver the old message, then let the new one through. What does the first passenger see?** Swap the order and try again.

| Arrival order | First update | Second update | Maximum at the end |
|---|---|---|---:|
| Old, then new | 16 beats 15. Platform 2 appears. | 18 beats 16. Platform 4 appears. | 18 |
| New, then old | 18 beats 15. Platform 4 appears. | 16 loses to 18. Platform 4 stays up. | 18 |

Both runs finish with the right platform and the right number on disk. A test that checks only the end would miss the passengers on the stairs.

Until the board hears about 18, a message carrying 16 looks exactly as it would if the old computer were still in charge. Even a perfect record of previously seen message IDs wouldn't help. This is the first time that message has arrived.

## When can the station announce the handover?

I'd separate two facts on the board. The last message it showed came from 15. The computer entitled to change it has grant 16, installed when that computer took over.

To transfer control, install grant 18 **at the board** before announcing that the handover is complete. Make installations and updates take turns against the same durable record. Never let an installation lower the number. As each update takes effect, require its grant to equal the installed one. This way of excluding a former writer is called **fencing**.

Play the troublesome order again. The old message arrives first, carrying 16. The board already has 18 installed, so Bath stays blank. When the new message arrives, 18 matches and the first platform anyone sees is 4.

What if the old computer checked with another server just before sending? Control could still change between that check and the moment the board lights up.

The price shows up when the board is unreachable. The handover stays open. Grant 16 can still act until installation, so the successor needs to check what appeared in the meantime. If the station requires exclusion from the instant of election, the election and display changes must share an enforceable order, or the station must disable the old grant in advance.

Here the guarded write is the instant the board changes. If a separate screen can play queued messages later, the screen needs to enforce the rule too.

## Optional · Three ways to break the fix

- **Tighten the original test to “strictly greater.”** A 16 arriving first still beats 15. Now let the new computer post two valid changes under 18. The second loses to its own first update.
- **Deliver an old installation of 16 after 18.** A blind overwrite would give the old computer its power back. Install only trusted advances, make a repeat of the same installation harmless and keep the installed grant through restarts. If the old computer wins again, issue a fresh number.
- **Deliver two updates from the current computer in reverse order.** Both carry 18. Give updates within that grant their own order, and use request IDs to recognize repeats.

Would you require a handover at every screen for a display of yesterday's passenger count? If an older count is acceptable until the latest one arrives, remembering the highest display revision seen can be enough. Include the order of changes within a grant. That cheaper rule lets a new count replace an old one without letting the old one come back.

---

*Sources.* The station display is hypothetical. The [two arrival orders](../../../research/extensions/distributed.md#bounded-checks) were checked with one command per grant and atomic comparisons. The test used 6, 7 and 9 in place of 15, 16 and 18. A [separate six-order check](../../../research/extensions/review/distributed.md#independent-checks) added a second valid command under 9. The [takeover analysis](../../../research/investigations/conflicts.md#two-different-meanings-of-a-takeover) explains the distinction. These are models, with no live display or election involved.

[Distributed Systems](README.md) · [Full sequence · Cross-shard transactions →](cross-shard-transactions.md)
