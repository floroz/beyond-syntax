# Fencing stale writers · Can the former leader still issue a room pass?

At 08:59 the reservation servers elect B in term 9. Their booking log is intact. A separate pass service accepts instructions from the desk leader. Assume issuing a pass means activating it in that service’s durable records. Every door checks those records. A message from the old leader A, sent in term 7, is still on its way. The last pass issued was in term 6. Term 8 had no leader.

The desk wants this rule. **Once the handover is declared complete, every new pass must come from the current leader.** A pass handed out in error can be used immediately. Replacing it later won't undo an entry.

## Pause the new leader

A proposal attaches a verifiable grant to each instruction, numbered here by the winning term. A bare election number would let even a losing candidate claim authority. Starting with a maximum of 6, in one durable operation the pass service accepts a term higher than its stored maximum, records that term and issues the pass. For now each leader sends just one instruction, with a different request ID.

Declare the handover complete at the election. Keep B paused. Deliver A's message. Does anyone get a pass? Then rewind and deliver B's message first. Decide whether you'd ship this rule based on the **first** pass in each run.

## Compare the records at the door

| Arrival order after declared handover | Remember only the largest term seen | Install B's authority before completing the handover |
|---|---|---|
| A, then B | 7 beats 6. A issues a pass. 9 beats 7. B issues one too. | A is refused. B issues a pass. |
| B, then A | 9 beats 6. B issues a pass. A loses to 9. | B issues a pass. A is refused. |

Both runs of the first design finish with 9 on disk. A test that examines only that number misses an unauthorized pass. Before B's first message, the recipient sees precisely what it would see if A were still the leader. A unique message ID can't help because A's message has never arrived before.

**Fencing** gives the destination a way to exclude an old owner. In this design the service already has A’s grant 7 installed, even though A has issued no passes. Install B’s grant 9 before declaring the transfer complete there. Make installation and pass issuance take turns against the same durable record. Each issuance must match the installed authority at the instant it takes effect. Checking the leader first and calling the pass service later leaves room for a transfer between those steps.

This changes when the desk can announce success. If the pass service is unreachable, keep the transfer pending. A can still act until installation. B must account for passes issued in that interval. A rule requiring exclusion from the instant of election would instead need the election and effect to share an enforceable order, or old authority to be disabled in advance.

## Make the successor do some work

Drop A's message altogether. B's first pass must work without waiting for 7 or 8. B's second legitimate pass also carries 9, so compare for **equality** with the installed term and handle repeat request IDs separately. Now replay an old **installation** of 7 after 9. A blind overwrite would reopen the door to A. Accept only trusted advances, treat a repeat of the same installation as a no-op and preserve the record through restart. If A takes office again, give it a fresh term so a forgotten message from its earlier tenure still loses.

Would you pay this coordination cost for a replaceable lobby display? If it's acceptable to show yesterday's count until a newer update arrives, a durable maximum on **display revisions** can suffice. Include an order for updates within a term. The display can tolerate the intermediate result that the door cannot.

*Evidence.* The pass service is fictional. The [takeover comparison](../../../research/investigations/conflicts.md#two-different-meanings-of-a-takeover) covers both arrival orders and the danger of reusing authority. The [two-order check](../../../research/extensions/distributed.md#bounded-checks) enumerates accepted commands under both rules. It assumes the destination enforces each comparison atomically.

[Distributed Systems](README.md) · [Next, can two venues approve independently? →](cross-shard-transactions.md)
