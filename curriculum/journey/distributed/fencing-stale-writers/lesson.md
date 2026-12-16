# Fencing stale writers

The 17:26 to Bath has moved to platform 4. A message telling passengers to go to platform 2 is still making its way to the departures board.

Your station has just switched control of the board from one computer to another. The old computer sent the message while it was in charge. The new one knows about platform 4. If the board flashes up *Platform 2* for thirty seconds, people will start walking.

The board starts with no platform showing for Bath. The station wants a simple rule. **Once the handover is complete, the old computer must never be able to put a new message on the board.**

## What should the board remember?

Each time a computer wins control, it gets a signed grant with a higher number. The old computer has grant 16. Round 17 had no winner. The new computer has grant 18. Only a winner gets a valid grant.

The board remembers the highest grant it has seen on a message. The last update came from grant 15. The proposal is to accept any valid grant at least that high and save the new maximum along with the change to the board. The board does both in one operation that survives a restart.

Declare the handover complete as soon as the new computer wins. Each computer sends just one update for Bath. At the end of two trial runs you find identical records on both boards.

> 17:26 Bath · Platform 4 · Highest grant seen 18

**Can you tell the station manager that nobody was sent to platform 2 after handover?** Write down what the first passenger sees after each delivery. Start with Bath blank and a maximum of 15. Deliver 16 before 18 on one board, then reverse the order on the other.

<details>
<summary>Interactive experience · What did the passenger on the stairs see?</summary>

Open on two identical final boards. Let the reader uncover the arrival logs by rewinding to the handover announcement. Set out two undelivered messages, *16 · Platform 2* and *18 · Platform 4*. Choose which reaches the board first, compare its grant against the saved maximum and show the result on the display. Keep a small copy of the display after each arrival, including a rejected one.

Run the other order alongside it. Line up the two announcements, the passenger's first view and the final records. The browser applies one signed message per grant and saves the comparison result and any display change atomically.

</details>

Send 16 first and it beats 15. The first passenger heads for platform 2. Grant 18 then beats 16 and sends the next passenger to 4. In the reverse order, 18 beats 15 and the later 16 loses to 18. Both passengers see 4.

A test that checks only the end misses the people on the stairs. Until the board hears about 18, a message carrying 16 looks exactly as it would if the old computer were still in charge. A perfect record of previously seen message IDs wouldn't help. This is the first time that message has arrived.

## When can the station announce the handover?

Give the board two records. The last update it displayed came from 15. The computer entitled to change the board has grant 16, installed when it took over. This time an update takes effect only if its grant **equals** the installed grant. A trusted installation can advance that number. The board saves installations and display changes durably, one at a time.

**Place the announcement before or after verified installation of 18.** Deliver the delayed 16 update immediately after your announcement. What does the board compare? Now disconnect the board from the installer just as the new computer wins. What can the station promise?

<details>
<summary>Interactive experience · Choose the instant control changes hands</summary>

Reset Bath to blank. Show *Last displayed by 15* separately from *Installed grant 16*. Choose when to announce completion relative to election, installation and its acknowledgment. Insert the old update just after the announcement, then deliver the new one after installation. Print the actual equality test next to each resulting display. Installing a grant changes only the authorization record.

Replay with the installation link down and the old message still deliverable. Let the reader inspect who can act while the announcement waits, reconnect and verify the installed value. Preserve any platform already on screen. Use local, ordered events and trusted grants that never move backward.

</details>

Announce at election and the old update can arrive while **16 equals 16**. Platform 2 appears after the announcement. I'd install 18 **at the board** and verify it before announcing completion. Now 16 fails against 18. Bath stays blank until 18 posts platform 4. Excluding a former writer this way is called **fencing**.

The price shows up during disconnection. The handover stays open. Grant 16 can still act until installation, and installing 18 won't clear a platform that already appeared. The successor needs to check what passengers can see. If the station requires exclusion from the instant of election, the election and display changes must share an enforceable order, or the station must disable the old grant in advance.

**What if a separate screen buffers commands?** A check at the sending computer leaves time for control to change before the board lights up. Even a check at the board leaves the same gap if a screen can play an old command later. Enforce the rule where the message actually becomes visible.

## Optional · Three ways to break the fix

- **Tighten the original test to “strictly greater.”** A 16 arriving first still beats 15. Now let the new computer post two valid changes under 18. The second loses to its own first update.
- **Deliver an old installation of 16 after 18.** A blind overwrite would give the old computer its power back. Install only trusted advances, make a repeat of the same installation harmless and keep the installed grant through restarts. If the old computer wins again, issue a fresh number.
- **Deliver two updates from the current computer in reverse order.** Both carry 18. Give updates within that grant their own order, and use request IDs to recognize repeats.

Would you require a handover at every screen for a display of yesterday's passenger count? If an older count is acceptable until the latest one arrives, remembering the highest display revision seen can be enough. Include the order of changes within a grant. That cheaper rule lets a new count replace an old one without letting the old one come back.

---

*Sources.* The station display is hypothetical. The [two arrival orders](../../../../research/extensions/distributed.md#bounded-checks) were checked with one command per grant and atomic comparisons. The test used 6, 7 and 9 in place of 15, 16 and 18. A [separate six-order check](../../../../research/extensions/review/distributed.md#independent-checks) added a second valid command under 9. The [takeover analysis](../../../../research/investigations/conflicts.md#two-different-meanings-of-a-takeover) explains the distinction. These are models, with no live display or election involved.

[Distributed Systems](../README.md) · [Full sequence · Cross-shard transactions →](../cross-shard-transactions/lesson.md)
