# First release · proposed lesson treatments

> **Historical proposal · 15 December 2026.** This document records the original two-discipline scope. See the [current requirements](prd.md) and [product map](product-map.md) for the application today.

These are product proposals based on the [research briefs](../curriculum/README.md). Each row describes the essential experience. Learners can move on at any point. Keep alternatives available for replay. Use the same state transitions for keyboard and reduced-motion readers.

## 01 · Problem framing

| ID | Mode | Action → visible consequence |
|---|---|---|
| 01.01 | 4 · Decide | Reschedule payroll imports. Replay two timelines against the bank cutoff. An earlier import saves one payment while the late approval still misses. |
| 01.02 | 4 · Decide | Define “closed” for an archive job. Advance Friday to Monday and see whether an unpaid claim vanishes from accounting. |
| 01.03 | 3 · Manipulate | Clear 400 pending cases, then advance twenty workdays. Watch the backlog rebuild. Change the return rate and compare the slopes. |
| 01.04 | 2 · Step through | Reveal a second company's invoice history line by line. Pause on the first repeated reference and trace the resulting incorrect match. |
| 01.05 | 5 · Sequence | Choose the audit scope, then discover a missing month. Play out the plan and inspect which evidence is still missing at the deadline. |

## 05 · Architecture and distributed systems

| ID | Mode | Action → visible consequence |
|---|---|---|
| 05.01 | 3 · Manipulate | Move the finish line from queue receipt to durable order decision. Replay the same burst and see the percentage within budget change. |
| 05.02 | 4 · Decide | Merge two billing identities. Watch contact entitlements disappear under a shared ID or survive through an explicit mapping. |
| 05.03 | 4 · Decide | Close a storage session. Follow a refund calculation through a lazy record or explicit facts. Highlight the matching TypeScript line as each dependency resolves. |
| 05.04 | 2 · Step through | Advance a rule change across three lending procedures. Trace one missed exception, then replay through a shared Python policy. |
| 05.05 | 4 · Decide | Extract pricing or isolate reporting. Start month-end reports and watch which processes still share the exhausted resource. |
| 05.06 | 4 · Decide | Choose a save policy and release two edits in sequence. Watch revision 13 get overwritten or the stale editor receive a conflict. |
| 05.07 | 5 · Sequence | Interleave two sign-offs. Replay under stronger isolation and inspect the second transaction's retry against the changed roster. |
| 05.08 | 4 · Decide | Choose where to read after a write. Watch which version reaches the reader and what the route costs. See the landing excerpt below. |
| 05.09 | 6 · Explore | Change the partition key, bucket count and tenant mix in a bounded model. Run a hotspot workload and a tenant report to see both load and query fan-out. |
| 05.10 | 4 · Decide | Drop a confirmation, then retry with a new or reused booking ID. Synchronize Go request code with the courier's ledger. |
| 05.11 | 3 · Manipulate | Set attempt limits in three layers. Animate the worst-case call tree and count the database attempts for one request. |
| 05.12 | 4 · Decide | Disconnect two regions and submit two claims for one space. Compare independent promises with deferral when the owner cannot be reached. |
| 05.13 | 5 · Sequence | Crash between payment and publication. Repair with an outbox, then interrupt the relay after delivery. Trace the replay through fulfillment. |
| 05.14 | 5 · Sequence | Order the booking steps. Encounter a rejection or an ambiguous timeout. Follow compensation until the remaining obligation is explicit. |

## Landing excerpt · 05.08

**You saved the new address. Why did the old one come back?**

1. The reader watches a primary accept version 42. A nearby replica still holds 41. A refresh arrives before replay. Both values stay visible.
2. Ask “Where should this read go?” The nearest replica returns 41 quickly. The primary returns 42 on a longer route in this example. Waiting for the replica returns 42 once it catches up.
3. Replay the same timeline with a longer delay. Show why a fixed sleep is fragile. Explain the minimum version a session can require and where extra waiting or traffic goes.
4. Offer **Continue this lesson** and **Explore the curriculum**. The full essay asks what happens on a colleague's device.

This is a fictional single-writer service with a healthy primary and no failover during the example. Labels show version order. Travel times illustrate this setup and carry no performance claim.

## Treatment rules

A level 2 sequence requires a deliberate advance to the revealing state. Level 6 has defined inputs, deterministic behavior and a clear stopping condition. Keep every other action optional unless the lesson depends on comparing outcomes. Explain the trade-off in prose even when the animation makes it obvious.
