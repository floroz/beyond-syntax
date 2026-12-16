# What’s on your desk?

I’d give engineers seven places to start, picked by the decision they owe someone today. “The photo is wrong” could bring me a support ticket, a request to redesign the upload flow or a release someone wants stopped. Each calls for different work. **What would let me close this ticket, approve this change or tell someone to wait?**

The map is my proposal. The links point to the research behind the choices. The repair service below is an invented workplace, built around a [worked example about choosing a part](../../research/knowledge/access.md#when-more-information-earns-its-place).

## A map of the work

| Occasion | What comes across the desk | What I’d want to bring back to the team |
|---|---|---|
| **Scoping a request** | “Require a photo.” “Remove the duplicate form.” “Let a relative do this for me.” | A case the proposed rule gets wrong, who bears the cost and a smaller change worth trying. Test [what evidence is needed](../../research/knowledge/access.md), [who can supply it](../../research/knowledge/commitment.md#a-value-can-be-valid-and-unwanted) and [who may act](../../research/knowledge/authority.md#a-withdrawal-can-leave-work-behind). |
| **Changing existing code** | Replace a library, extract a shared function, turn a loop into a background job. | The behavior each caller depends on and a change small enough to preserve it. Follow a [borrowed value past the next iteration](../../research/knowledge/lifetime.md) or an [exception to the first handler that catches it](../../research/knowledge/lifetime.md#a-failure-also-needs-to-survive-its-journey). |
| **Reviewing a proposed shortcut** | “Stop searching after 20.” “Skip records we’ve seen.” “We already checked availability.” | An argument for what can safely be skipped, or the smallest input or sequence that defeats it. Check [ties, remaining search depth](../../research/knowledge/discarding.md) and [what can change between check and use](../../research/knowledge/authority.md#both-requests-can-be-legitimate). Keep the simpler full calculation in contention. |
| **Investigating a report** | A save vanished. A customer may have been charged twice. A test passes with the wrong answer. | Two explanations that fit the report, an observation that separates them and a safe next action while the cause is open. Trace [which copy answered](../../research/knowledge/freshness.md), [what might still complete](../../research/knowledge/commitment.md#after-the-reply-disappears) or [what the test actually compared](../../research/knowledge/evidence.md). |
| **Deciding whether to expand a rollout** | A trial looks better. An old and a new release disagree. Someone wants to enable a new kind of write. | A reason to expand, hold or reverse. Find [who disappeared from the comparison](../../research/knowledge/evidence.md#what-the-observation-process-removed) and the [first accepted change the fallback cannot handle](../../research/knowledge/return.md). |
| **Keeping service available** | Reports monopolize workers. A database is running out of room. Restored jobs are approaching their deadlines. | A choice about what can wait, what needs protection and when to buy or separate capacity. Account for [waiting, maintenance and retries](../../research/knowledge/capacity.md), [sharding and isolation](../../research/knowledge/sharding.md), and [which operations can safely reopen](../../research/knowledge/return.md#when-neither-copy-is-a-fallback). |
| **Retiring a path** | Close an inbox, stop an export, switch off an old writer or remove a helper’s access. | A list of people and jobs still relying on the path, who will take unfinished work and what would justify shutdown. Look for [dormant writers](../../research/knowledge/return.md#where-a-planned-move-can-fail), [claims that never reach the replacement](../../research/knowledge/access.md) and [authority that should end even while work continues](../../research/knowledge/authority.md#a-withdrawal-can-leave-work-behind). |

These are recurring occasions. A small change might take only one. Two distinctions earn the extra space. I can explain a support ticket without knowing how often the problem happens across a rollout. I can also show that a new route works for everyone who tried it while knowing almost nothing about who still needs the old one.

## One month at a repair service

A team receives damaged-laptop photos by email. A new upload flow promises fewer trips with the wrong part. Give each week two short visits. Make one call, then come back when a colleague brings a complication. Four occasions are enough for this route.

**Week 1 · Scoping a request.** A technician needs to know whether a crack crosses the hinge mount. A crop showing only the crack is useless. A whole gallery exposes unrelated photos. Try asking for one picture showing both crack and mount when a local assessment can’t settle it. Then take a call from someone who cannot position the laptop and camera together. Decide what the service can offer without making an upload compulsory. The trade is staff time, privacy and possible repeat visits.

**Week 2 · Changing existing code.** The team already generates a description for each incoming picture. A colleague wants to collect these labels for the technician’s end-of-day list. The code review below turns on how long a value stays valid. Come back when the technician asks for a list of IDs only. Does the original fix still earn its cost?

**Week 3 · Deciding whether to expand.** Fewer completed repairs required a second visit. Before recommending expansion, look for cases waiting for a usable picture. They could disappear from the statistic precisely because the new process delayed them. Return to the original requests in both groups at the same follow-up date. Compare successful first visits alongside unresolved requests. Try giving the unknown cases the best and worst plausible outcomes. If that changes the recommendation, identify the missing callbacks worth making. [What bounds on missing outcomes can establish](../../research/knowledge/evidence.md#what-the-observation-process-removed).

**Week 4 · Retiring a path.** Even if the trial holds up, can the team close the inbox? Trace a customer replying to an old thread and a technician waiting for a promised second picture. Compare a staffed transition with keeping a smaller assisted route. Decide who answers outstanding requests and when the old address can stop accepting new ones. A quiet inbox says little about customers who never found a usable way to ask for help.

The month ends with a recommendation about an actual service cost. A team could keep the new upload flow and keep paying for some human help. That’s a defensible result even if the original business case assumed the inbox would disappear.

## Two independent entry points

### Code review · Can we collect these labels for later?

A loop reads a repair ID and a label, prints them, then advances the database cursor. A proposed change appends each pair to a list. The query and the number of rows are unchanged. Would you approve it?

Suppose the driver lends the caller a view of bytes until the next row. With two rows the list can retain two different IDs and two views into the same reused space. Reading the first label inside the loop tells us nothing about its value at the end. **Check the pairs after collection.** If the list owes the technician the original text, copy each label while valid. If only IDs are needed, parse them then and discard the views. If the driver already returns independent strings, the extra copy buys nothing.

That’s enough to make memory ownership useful in an ordinary review. The [cursor example](../../research/knowledge/lifetime.md#the-cost-of-keeping-a-value) gives a specific contract and explains how a tiny view can sometimes keep a much larger allocation alive. The repair list is an illustration.

### Capacity discussion · Someone suggested sharding. What would it buy us?

A replica keeps another copy. Sharding divides rows among writers so different writers can accept changes independently. First ask what runs out during the busy interval. A report that tolerates slightly old data might move to a replica. If edits still overwhelm one writer after cheaper changes, ask whether the edits divide by customer and which changes must commit together.

Imagine technicians on the phone waiting for a repair record while the regional office runs a monthly report. Pause the report in a replay of the busy hour. If lookup times recover, try moving the report off peak. If they're still slow, check whether a single busy workshop accounts for more writes than any one destination could accept. In that case [splitting by workshop](../../research/knowledge/sharding.md#can-this-layout-possibly-work) leaves the hardest problem intact.

If one customer can take everyone else down, stall that customer and follow a healthy request through the shared worker pool. A database split alone may leave it waiting. Follow [read freshness](../../research/knowledge/freshness.md) when moving reports or [recovery](../../research/knowledge/return.md) when planning a move. Neither is an entrance requirement. The [placement review](../../research/review/README.md) supplies no universal size or utilization threshold.

## What this organization gives up

- **Foundations are scattered.** A search shortcut introduces graph traversal and a changing amount of remaining work. A capacity decision introduces a lower bound. Readers looking for a cumulative treatment of algorithms or concurrency will have to piece it together. I’d leave language surveys and broad coverage of networking outside this month.
- **Retirement is a deliberate stretch.** The investigations support testing alternate routes, unfinished obligations and dormant jobs. I’d also want to cover a monthly export that someone forwards to an unknown downstream user. The evidence doesn’t tell us how to discover every recipient or choose a notice period. That gap matters even when shutdown causes no visible incident.
- **The sequence is untested.** The [research limits](../../research/knowledge/scope.md#where-the-evidence-runs-thin) include few uneventful changes, small teams and people who silently gave up. The cases show ways a choice can fail. They cannot establish which occasions are most frequent or whether eight visits are enough to transfer the reasoning to a different job.
