# Consensus and leader election · The fastest replica wants the job. Can it keep Jo's room?

Jo holds confirmation X for Studio 4 from 10:00 until 11:00. A network break cuts server A off from B and C. The clerk can still reach A. The website can reach B and C. C notices trouble first and asks to take over. Its calendar shows Studio 4 as free.

These servers run **Raft**, a protocol for agreeing on a sequence of decisions despite crashes and delayed messages. Here the voters store the booking log itself. The membership stays fixed, durable records survive restarts and every room decision goes through that log. Each server applies committed commands in order, recording each request identifier and its result. An approval grants exclusive use for the requested interval. Check every active confirmation for overlap, allowing a new class to start at the previous end. The servers can fail or lose contact but follow the protocol.

## Cast B's vote

A log is a numbered list of commands. Each has a position, or *index*, and the election round, or *term*, of the leader that wrote it. Here `41/7` means position 41 from term 7. All three share the same first 40 entries.

| Voter | Last durable entries just before C campaigns |
|---|---|
| A, leader in term 7 | 40/6, 41/7 X, 42/7 Y |
| B | 40/6, 41/7 X |
| C | 40/6 |

A stored X on A and B in term 7, committed it, applied the room check and confirmed Jo. B might not yet have learned that X committed. After the break, A alone appended Y, a request for the following hour.

A majority here is two. A voter can grant one vote per term, including to itself. It compares the candidates' logs by **last entry term first, then index**. It refuses a candidate whose log trails its own. For this exercise a leader can commit an entry from its current term once a majority has stored it. That also commits the earlier prefix. It cannot simply count copies of an older-term entry to make the same decision.

**C votes for itself in term 8.** Should B give it the second vote? Can A confirm Y while the election runs? Sketch the next two entries you want C to hold before it helps answer booking requests.

## Follow the surviving majority

B has an entry from term 7. C's last entry comes from term 6. B learns of term 8 and refuses. A new election number does nothing to improve C's log. A can still hear the clerk, but it has only one copy of Y. It must withhold confirmation even though Y doesn't overlap X.

B starts term 9 and votes for itself. C can vote for B. C refuses an append that assumes it already has 41/7. B backs up to the last matching entry, 40/6, and sends C the missing X and a new entry at 42/9 that makes no booking change, called a **no-op**. When B and C have stored that entry, B commits through 42 and applies the sequence. Tell C of the commit so it can apply it too. Both calendars now include Jo. B can now commit a competing request at 43/9 for a class starting at 10:30. Applying the command records a refusal because X already occupies the room. A committed decision can be a “no.”

When the network heals, A learns the newer term and steps down. The logs differ at position 42. A replaces its uncommitted Y with B's 42/9 and receives 43/9. Y may still be wanted. A caller with no final answer can check its stable request identifier and resubmit through the current leader if appropriate. A lost reply alone would never prove a command was overwritten.

**Let C vote, then cut its link before it stores anything new.** B has won the election, yet cannot commit 42 alone. Even a question like “Is the next hour free right now?” needs care. In Raft’s read procedure B first commits an entry in its term, checks with a majority that it still leads for this read and waits until it has applied the required decisions. A past election win cannot answer for the present.

## Change who holds the records

Why did two out of three matter? Any pair that could elect a leader includes a member of the pair that stored X. Here B's log check prevents the stale candidate from winning. If all three become isolated, none can commit new bookings. Progress requires enough voters to communicate long enough to elect and replicate.

Now give the three voters only a directory of database addresses. They can unanimously appoint C's database and still have no copy of X among them. Stop old writers and reconcile the binding bookings before reopening. If a separate shared store already enforces every booking decision and survives the handoff, the election can simply choose who schedules the work. The price of putting bookings through the replicated log is waiting for other machines on the write path. The directory alone buys no such protection.

*Evidence.* This [Raft trace](../../../research/extensions/distributed.md#consensus-and-elections) is a constructed execution. In [GitHub's 2018 incident](../../../research/investigations/recovery.md#what-could-the-responder-defend-at-github), a controller election and missing database changes were separate facts. The desk's log is a different design.

[Distributed Systems](README.md) · [Next, what happens to the former leader's messages? →](fencing-stale-writers.md)
