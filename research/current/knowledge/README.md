# Engineering judgment

A customer says, “I changed my address. It changed back. Should I submit it again?”

It depends what the address is for. In a profile, the save may have succeeded and the page may be [showing an old copy](freshness.md). If a parcel has already been dispatched, even a perfectly current profile tells us little about the label on it. If somebody deliberately corrected the address since the first save, resubmitting the old request could undo their work.

The useful question is **which earlier fact must the next action respect?** In this invented case, look for the acknowledged revision to answer the editor, the handoff to the carrier to change the shipment, and any competing edit before overwriting it. The same address field participates in three different decisions. Improving its accuracy in one place can't settle all three.

## What are you deciding?

| At work today | Start here |
|---|---|
| An importer needs faster reads. A search seems to do too much. | [How much work can the answer do without?](discarding.md) separates delaying a sort, stopping a search and skipping a duplicate. |
| Collected rows change, a read times out or a dependency breaks a caller. | [What did the caller actually get?](lifetime.md) follows borrowed bytes, partial progress and exceptions across processes. |
| A form might be redundant. A partner wants more data. | [Which facts does this decision need?](access.md) finds the distinction a verifier lacks and the one a recipient could do without. |
| Purchases repeat or a reply goes missing. | [Did they mean it, and can we try again?](commitment.md) connects prevention, undo, settlement and the caller who has given up. |
| Two bookings conflict, ownership changes or someone challenges a decision. | [Who can still act?](authority.md) follows a claim through commit, withdrawal, delegation and appeal. |
| A check passes too easily or a metric improves. | [What would have made this result look wrong?](evidence.md) tests the comparator, the population and the risk of collecting another trace. |
| CPU use falls while deadlines slip. | [What does one more job displace?](capacity.md) follows held resources, maintenance and expiring work. |
| A save appears to vanish. Can reads move to replicas? | [I saved revision 8. Why am I seeing 7?](freshness.md) separates standby replay, a late cache fill and an old view on the primary. |
| The database is growing. Should it be sharded? | [When does a database need another writer?](sharding.md) compares fixes on one writer, whole groups and row placement, including the second move. |
| A move failed or two sites accepted changes. | [What would going back actually restore?](return.md) distinguishes a stale copy, an incapable fallback and competing histories. |

## Three connections worth keeping

**Less information can be exactly right.** An append-only importer can keep just the current winner. A repairer may need only a picture of the crack and hinge together. In both cases name a future decision that would require what you removed. If an importer must handle deletion of the winner, keep a way to find the runner-up. If a repairer needs a wider view, ask for that view. In the first case retaining extra information costs space. In the second it can expose a bystander. [Discarding work](discarding.md) and [limiting disclosure](access.md#when-more-information-earns-its-place) share a test, with different consequences for being cautious.

**The right to stop depends on who continues.** A search can quit when remaining candidates cannot win. A request can stop waiting before a read stops writing. A mail sender can forget its copy after a receiver accepts responsibility, long before anyone reads it. Search needs proof that nothing left matters. [A local timeout](lifetime.md#a-timeout-leaves-two-independent-questions) or [a handoff](commitment.md#when-can-the-sender-forget) may instead require someone to finish work that still matters.

**A successful repair can erase evidence of the original failure.** The new owner publishes 8 after the former one briefly installed 7. A queue drains by dropping expired work. A buyer gets a refund. In each case the final state can look right. Whether that settles the matter depends on whether an intermediate action was itself consequential. A current mirror and [a record of every transition](return.md#which-debts-survive-a-correct-restore) demand different histories. Keeping more history also has a cost, including [what happens after access ends](authority.md#a-withdrawal-can-leave-work-behind).

## Following the evidence

These articles make editorial arguments. Named cases describe what the cited participants, documents or reviewers report. Worked examples and proposed tests illustrate consequences under stated assumptions. They supply no estimates of how often the failures happen. A possible execution can disprove a guarantee without proving what happened in a particular incident.

[Find a source](sources.md) by case, author, book or available passage. Follow the [amended investigations](../investigations/README.md) for detailed reconstructions, experiments and exact locators, and the [review record](../review/README.md) for objections and corrections. [Where the disciplines and principles landed](scope.md) explains the choices behind the collection and what remains unsettled.
