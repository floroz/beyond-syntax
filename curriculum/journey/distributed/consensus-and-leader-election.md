# Consensus and leader election

A community radio station has promised the Sunday ten o'clock hour to a live concert. The producer has already told the band. Five minutes later the station's scheduling site shows the hour as free.

There are three servers behind the site. A confirmed the concert and can still talk to the producer, but it has lost contact with B and C. Now C wants to take over. The gap at ten comes from C's own copy. It hasn't checked the hour with anyone else.

## Put yourself in B's chair

Each server keeps a numbered list of requests called a **log**. Once a request's place in that list is settled, or **committed**, no future leader may remove it. Different servers can learn the news at different times.

Each server **applies** the settled requests in order to build its schedule. A show gets the airtime only if no part of it overlaps another show. The station saves the answer against the request ID before replying.

That agreement on a common sequence is **consensus**. The station uses a protocol called **Raft**. One server, the leader, proposes the order. The three servers can crash and messages can go missing, but they follow the rules and keep their logs and election records through a restart.

Each election starts a numbered round called a **term**. The entry `41/7` is instruction 41, written by the leader of term 7. Two votes win. Each server adopts any higher election term it hears about and can vote once per term, including for itself. A voter refuses a candidate whose log trails its own. Compare the **term of the last entry** first. On a tie, compare entry numbers.

All three servers have applied the same decisions through 40. B is in term 7 and has the concert at `41/7` on disk. Its last known commitment is 40. C votes for itself in election term 8 and asks B for a vote. C reports a last entry of `40/6`.

**Which two numbers decide B's vote?** Write down B's new election term and its answer to C. Does B need to hear from A about the concert before voting?

<details>
<summary>Interactive experience · Open C's ballot at server B</summary>

Show only B's log, commitment and calendar beside C's ballot. Separate the ballot's election term from the last entry's term and index. Let the reader pick the fields to compare and predict B's answer. Process the higher election term, then apply the voting rule. Underline the decisive comparison and record the actual vote separately from the prediction.

Reveal A's log and the path of its confirmation to the producer. Trace which entries had two copies and where the commit notice vanished. Keep an imagined vote for C outside the legal sequence. Model three fixed voters and scripted deliveries entirely in the browser.

</details>

B moves to election term **8** and refuses the vote. C's last entry comes from term **6**, behind B's **7**. The election term tells B which round it's in. It can't make C's log any newer.

Now look at all three disks.

| Server | Last entries on disk |
|---|---|
| A, leader in term 7 | `40/6` · `41/7` concert · `42/7` gardening |
| B | `40/6` · `41/7` concert |
| C | `40/6` |

A knew the concert was on A and B. It committed the entry, checked the hour and said yes. B missed the commit notice. Its vote protected a binding promise even with that message missing.

After losing contact, A added a request for gardening from 11 to noon. The concert ends at 11 sharp. The hour fits, but A has only one copy. Here a leader needs two copies of a **current-term** entry to advance commitment by counting copies. That settles all the entries before it too.

## Can B put the concert back on screen?

B starts term 9 and votes for itself. C can vote for B. Now B leads, with the concert on disk and no word from A about whether it was ever confirmed. B adds `42/9`, a **no-op** that changes nothing on the schedule. To append an entry, the receiver must have the matching entry immediately before it.

**Try sending only 42 to C. Where must B resume copying?** Draw separate marks for what each server stores, knows is committed and has applied. Move each mark only when you can name the message or local action that allows it.

<details>
<summary>Interactive experience · Rebuild the Sunday schedule one message at a time</summary>

Begin with the three disks above. Deliver C's vote to elect B in term 9. Have B store the no-op. Let the reader send just 42 or both 41 and 42. Check the preceding entry's number and term on C. At a mismatch show the missing predecessor and let B back up. On a match, copy the suffix and return a storage acknowledgment. Keep separate markers for stored, known committed and applied beside each calendar. Allow commitment by copy count only when B knows a majority holds its current-term entry.

Step through applying on B, sending the commit position and applying on C. Repeat the copy, acknowledgment, commitment and application steps for a 10:30–11:30 phone-in at `43/9`. Compare its place in the log with the calendar's answer, then reconnect A and highlight the changed suffix. Rewind the local trace to drop C immediately after its vote. Leave unsatisfied steps visible with the evidence each still needs.

</details>

C rejects 42 because it lacks `41/7`. Back up to the last match at `40/6`. Send the concert and the no-op together. Until C's acknowledgment comes back, B still knows of only one copy of its new entry.

The no-op earns its keep here. B can now count two copies of an entry from **its own term** and commit through 42. B applies the concert, tells C how far it committed and C applies it too. Both calendars show the concert.

Try a phone-in from 10:30 to 11:30. B and C commit the request at `43/9`. **What should the producer hear?**

Running the request records a refusal. Half an hour belongs to the band. The two servers agreed to consider the request in slot 43. The scheduling rule decides whether it fits.

When A reconnects it learns about term 9 and steps down. It keeps the concert, replaces its uncommitted gardening entry with `42/9` and accepts `43/9`. Imagine if A had said yes to gardening on the strength of its own copy. The station would now have a promise missing from every schedule.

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
