# Consensus and leader election

A community radio station has promised the Sunday ten o'clock hour to a live concert. The producer has already told the band. Five minutes later the station's scheduling site shows the hour as free.

There are three servers behind the site. A confirmed the concert and can still talk to the producer, but it has lost contact with B and C. Now C wants to take over. The gap at ten comes from C's own copy. It hasn't checked the hour with anyone else.

**What would you want B to check before voting for C?**

## The last page of each schedule

Each server keeps a numbered list of requests called a **log**. Once a request's place in the list is settled, or **committed**, no future leader may remove it. Different servers can learn the news at different times.

Each server runs the settled requests in order to build its schedule. A show gets the airtime only if no part of it overlaps another show. The station saves the answer against the request ID before replying.

That agreement on a common sequence is **consensus**. The station uses a protocol called **Raft**. One server, the leader, proposes the order. The servers can crash and messages can go missing, but all three follow the rules and keep their logs and election records through a restart.

Each election starts a numbered round called a **term**. The entry `41/7` is instruction 41, written by the leader of term 7. All three servers agree through `40/6`.

| Server | Last entries on disk |
|---|---|
| A, leader in term 7 | `40/6` · `41/7` concert · `42/7` gardening |
| B | `40/6` · `41/7` concert |
| C, first to call an election | `40/6` |

A got the concert onto A and B, committed it, checked the hour and said yes. B missed the message announcing the commit. The decision is binding even though B has yet to learn that it is. After losing contact, A added a request for a gardening show from 11 to noon. The concert ends at 11 sharp, so the two shows could run back to back.

Three rules decide the next few minutes.

1. Two votes win. Each server can vote once per term, including for itself.
2. A voter refuses a candidate whose log trails its own. Compare the **term of the last entry** first. If tied, compare the entry number.
3. A leader can commit an entry from its own term when two servers have stored it. That settles all the entries before it too.

**C votes for itself in term 8. Does B give it the second vote? Can A say yes to gardening while the vote is in progress?**

B moves to election term 8 and refuses. C's last entry is still from term 6. B has one from term 7. Meanwhile A has one copy of the gardening request. A free hour and a working connection to the producer still leave it one copy short.

## Can B put the concert back on screen?

B starts term 9 and votes for itself. C can vote for B. Now B leads, with the concert on disk and no word from A about whether it was ever confirmed.

B tries to append entry 42 on C. C objects because it lacks the preceding entry `41/7`. B backs up to the last match at `40/6` and sends two entries.

| Entry | What C stores |
|---|---|
| `41/7` | The concert request |
| `42/9` | An instruction that changes nothing on the schedule, called a **no-op** |

Why spend an entry doing nothing? B can count two copies of an entry from **its own term**. That lets it commit through 42 even without A's message. B applies the concert request, tells C how far it committed and C applies it too. Both schedules now show the concert.

Try adding a phone-in from 10:30 to 11:30. B and C commit the request at `43/9`. **What should the producer hear?**

Running the request records a refusal. Half an hour belongs to the band. The two servers agreed to consider the request in slot 43. The scheduling rule decides whether it fits.

When A reconnects it learns about term 9 and steps down. It replaces its uncommitted gardening entry with `42/9` and accepts `43/9`. Imagine if A had told the gardener yes on the strength of its own copy. The station would now have a promise missing from every schedule.

A producer who never heard back can look up the original request ID and resubmit it through B if the show is still wanted. An earlier success whose reply went missing should return the saved answer.

## Optional · Cut the link one message earlier

Let C vote for B, then disappear before storing anything new. Can B commit entry 42? Can it answer “Is eleven still free right now?”

B won, but it can't get the second copy. With no communicating pair, everyone waits. Progress needs a pair that stays connected long enough to elect and copy entries. For a fresh read, Raft's procedure first establishes a committed entry in the leader's term, checks with a majority that it still leads for this read and waits until it has applied the required decisions.

Any two voters here include someone from the pair that stored the concert. B's log check makes that overlap useful. There's a subtle limit across several elections. [Raft's five-server example](../../../research/extensions/distributed.md#a-booking-in-the-replicated-log) shows how a later leader could count three copies of an older, uncommitted entry and still lose it to a rival with a newer last entry. That's why B uses an entry from its own term to establish how far the log is settled.

## What do the voters actually store?

Imagine the three servers only keep a directory saying which scheduling database is in charge. They could agree unanimously to use C's database and have no record of the concert between them.

Before reopening, stop old writers and recover the binding schedule. If a separate shared database already preserves and enforces every decision through a handover, electing a scheduler can be enough. Putting every programme through the replicated log costs a wait for another machine on each write. It buys protection for the decisions carried in that log.

---

*Sources.* The radio station is fictional. The [worked Raft election](../../../research/extensions/distributed.md#consensus-and-elections) is a constructed sequence with three fixed voters. [GitHub's 2018 incident](../../../research/investigations/recovery.md#what-could-the-responder-defend-at-github) involved a controller election and unreplicated database writes. It gives no evidence that Raft lost a committed entry.

[Distributed Systems](README.md) · [Full sequence · Fencing stale writers →](fencing-stale-writers.md)
