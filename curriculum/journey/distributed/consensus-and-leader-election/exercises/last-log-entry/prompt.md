# Which voting rule protects the concert?

The reader has followed the lost commit notice and the Raft comparison in [Consensus and leader election](../../lesson.mdx). A can’t reach B or C but can still hear producers. B and C have applied through 40. B has the confirmed concert at 41 from term 7. Start by comparing applied positions while C runs with a log ending at 40 in term 6. A tie grants the vote. The candidate has its own vote and needs the other one.

Let the reader compare applied positions, last indexes and Raft’s last-term-first rule. Hold the selected rule while changing the election. In a separate history C also stored uncommitted entries 41–43 alone in term 6. Let either C or B run with these logs, each in a fresh election with the voter yet to vote. Applied positions admit either candidate. Length admits the longer C and blocks B. Raft admits only B in these examples. An election cannot by itself tell B what to apply.

Show both saved tails on one scale, the applied positions, the deciding field and who has the concert. State the vote and consequence in live text. The flawed rules are counterfactual, with no claim that Raft can lose a committed entry. Verify all nine combinations with keyboard controls at 320 px. Keep results legible with motion off.
