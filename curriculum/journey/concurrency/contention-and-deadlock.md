# Contention and deadlock · Will either transfer finish?

A clerk moves a temporary morning hold from room A to B. Another clerk moves an afternoon hold from B to A. Both destinations are free at the requested times. A failed transfer must leave the original hold intact. A third clerk must be able to move a hold between C and D while A and B are busy.

Every transfer takes two exclusive room locks in a single process. It keeps both until the change is complete. A waiting transfer keeps any lock it already holds. There are no automatic timeouts. All three clerks use the same lock objects for the same rooms.

## Read the two incident notes

In each case nobody has completed an A/B transfer in the last second. The C/D move finished. A test pause in the morning transfer is about to end.

| Case | Morning transfer | Afternoon transfer |
|---|---|---|
| Monday | Owns A and B. Paused before moving. | Waits for B. Owns nothing. |
| Tuesday | Owns A. Paused before asking for B. | Owns B. Waits for A. |

**Which day would you intervene?** Draw an arrow from each blocked transfer to the transfer that can release what it needs. Add the morning transfer's next action when the pause ends. Decide whether a single lock for the entire desk is worth its cost.

## Follow whoever can release the lock

On Monday the afternoon transfer points to the morning one. The morning transfer has everything it needs. Once it resumes it can finish and release both rooms. This is **contention**. The second clerk pays for the first clerk's delay.

On Tuesday the afternoon transfer already points to the morning one. When the morning transfer asks for B, draw the reverse arrow. Neither can reach its release step. That's a **deadlock**. Another minute of waiting cannot break it. Elapsed time alone could never have distinguished the two cases.

On Tuesday, suppose a blocked move accepts cancellation and releases its locks during cleanup. Cancel the afternoon move before it changes anything. Once it releases B, the morning move can finish. The afternoon clerk still needs a decision.

**What if the organizer released the afternoon hold during recovery?** The destination is still free. A retry that checks only A could recreate a canceled hold there. Under both locks, check that B still has the expected hold and that A can take it. In this case refuse the move. If a move can fail after removing its source, restore the original state before releasing the locks. A timer alone cannot do that work.

## Repair the next shift

Give every room a permanent order. Have every transfer take the lower room first, regardless of direction. Both now ask for A first. The loser waits empty-handed. The winner can get B and finish. More generally, following a chain of waits would require successively higher room numbers, so it cannot lead back to the first number. This reasoning covers only locks that follow the rule.

A single shared lock for all hold changes also removes the cycle. I'd use it for an infrequent, short operation if waiting across rooms is acceptable. Here C/D needs to keep moving, so I'd use the common room order.

**Test the maintenance path.** A bulk editor takes C, then A. The regular mover needs A and C. Can they hang? Let the mover take A first and the editor take C first. Each now needs the other's room. Have the editor collect the affected rooms up front, remove duplicates and acquire them in order too.

*Evidence.* These shifts adapt [controlled account transfers](../../../research/extensions/concurrency.md#transfer-waits) where canceling one waiter before any debit let its rival finish. The [watchdog review](../../../research/review/observation.md#checks--keep-the-two-separate-repairs) shows why a blocked stack without the lock owner leaves a diagnosis open.

[Concurrency and Execution](README.md) · [Next, two badges carry the same label →](borrowed-memory.md)
