# Consensus and leader election

A community radio station has promised the Sunday ten o'clock hour to a live concert. The producer has already told the band. Five minutes later the station's scheduling site shows the hour as free.

There are three servers behind the site. A confirmed the concert and can still talk to the producer, but it has lost contact with B and C. Now C wants to take over. The gap at ten comes from C's own copy. It hasn't checked the hour with anyone else.

## Put yourself in B's chair

It takes two votes to lead the station's three servers. C has voted for itself. It sends you the number of the election round it's running in and a description of the last booking request it has on disk.

| What you can see at B | Election round | Last request on disk | Written in round |
|---|---:|---|---:|
| B's own records | 7 | 41 · concert | 7 |
| C's request for a vote | 8 | 40 | 6 |

Both lists have the same request 40, written in round 6. Both schedules include the same decisions through 40. B hasn't heard whether the concert is settled. Its calendar still shows the hour as free.

Move to any higher election round you hear about. You have one vote per round. Refuse a candidate whose list trails yours. Compare the rounds in which the last requests on disk were written. If those match, compare the entry numbers. A candidate level with you can have your vote.

**Which round are you in now? Can you give C the deciding vote?** Underline the two numbers that settle the vote. Try covering up the concert because you haven't heard back from A. Would the same check still protect the band?

<details>
<summary>Interactive experience · Open C's ballot at server B</summary>

Show B's records through 40 and the extra concert request beside C's ballot. Separate the election round from the last entry's round and number. Let the reader pick the fields to compare and predict B's answer. Process the higher election round, then apply the voting rule. Underline the decisive comparison and record the actual vote separately from the prediction.

Let the reader hide the unconfirmed entry on B and compare the two lists again. Keep this imagined vote for C outside the legal sequence. Reveal A's log and the path of its confirmation to the producer. Trace which entries had two copies and where the commit notice vanished. Model three fixed voters and scripted deliveries entirely in the browser.

</details>

B moves to round **8** and refuses the vote. C's last entry comes from round **6**, behind B's **7**. Cover up the concert and both lists end at 40 in round 6. C could win with no record of the booking.

The station uses **Raft**. An election round is a **term**. Each server keeps a numbered list called a **log**. Read `41/7` as entry 41, written by the leader of term 7. Now look at all three disks.

| Server | Last entries on disk |
|---|---|
| A, leader in term 7 | `40/6` · `41/7` concert · `42/7` gardening |
| B | `40/6` · `41/7` concert |
| C | `40/6` |

A knew the concert was on A and B. That settled its place in the log. Once an entry is **committed**, no future leader may remove it. B missed the commit notice. Its vote protected a binding promise even with that message missing.

Agreement on a common sequence is **consensus**. One server, the leader, proposes the order. The three servers can crash and messages can go missing, but they follow the rules and keep their logs and election records through a restart.

Each server **applies** the committed requests in order to build its schedule. A show gets the airtime only if no part of it overlaps another show. The station saves the answer against the request ID before replying.

All three servers had applied the same decisions through 40. A went on to apply 41, found the hour free and told the producer yes.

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

Any two voters here include someone from the pair that stored the concert. B's log check makes that overlap useful. There's a subtle limit across several elections. [Raft's five-server example](../../../../research/extensions/distributed.md#a-booking-in-the-replicated-log) shows how a later leader could count three copies of an older, uncommitted entry and still lose it to a rival with a newer last entry. That's why B uses an entry from its own term to establish how far the log is settled.

## What do the voters actually store?

Imagine the three servers only keep a directory saying which scheduling database is in charge. They could agree unanimously to use C's database and have no record of the concert between them.

Before reopening, stop old writers and recover the binding schedule. If a separate shared database already preserves and enforces every decision through a handover, electing a scheduler can be enough. Putting every programme through the replicated log costs a wait for another machine on each write. It buys protection for the decisions carried in that log.

---

*Sources.* The radio station is fictional. The [worked Raft election](../../../../research/extensions/distributed.md#consensus-and-elections) is a constructed sequence with three fixed voters. [GitHub's 2018 incident](../../../../research/investigations/recovery.md#what-could-the-responder-defend-at-github) involved a controller election and unreplicated database writes. It gives no evidence that Raft lost a committed entry.

[Distributed Systems](../README.md) · [Full sequence · Fencing stale writers →](../fencing-stale-writers/lesson.md)
