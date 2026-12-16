# Foundations for working engineers

**Candidate map.** Start with a familiar piece of software and ask what each field lets an engineer figure out independently. Someone who can write a booking form can already reason about overlapping meetings. From there it takes one extra booking to discover why a correct overlap test can still leave two people holding the same room.

The disciplines below are places to return to by name. The proposed order reflects which ideas make later decisions easier. The [reviewed cases](../../research/review/README.md) support the distinctions. The grouping and the month of practice are editorial proposals.

## What belongs together?

| Discipline | Ideas worth carrying forward | A choice at work |
|---|---|---|
| Domain modeling | Identity, states, transitions, rules that must always hold | Does submitting a [request](../../research/knowledge/authority.md) reserve the room or put someone in line for a decision? |
| Interaction and accessibility | Selection, commitment, feedback, correction | Can someone using dictation [submit the country they chose](../../research/knowledge/commitment.md) and recover if the previous selection survives? |
| Algorithms and data structures | Ordering, ties, graphs, bounds on work | Can an [importer](../../research/knowledge/discarding.md) keep only the earliest record? What changes if records expire? |
| Programming languages and memory | Values, shared references, ownership, cancellation | Can a [row reader](../../research/knowledge/lifetime.md) queue a label for later or must it copy the bytes now? |
| Software design | Interfaces, dependencies, compatibility | Which [decoder failures](../../research/investigations/dependencies.md) should a library explain once, and which recovery choices belong to callers? |
| Testing and measurement | Independent expected results, counterexamples, sampling | Would the check catch a [missing last row](../../research/knowledge/evidence.md)? Could the experiment have excluded the people most affected? |
| Security and privacy | Delegation, revocation, inference from disclosure | Can a former helper still [read an old document](../../research/knowledge/authority.md)? What could a partner infer from [membership in a list](../../research/knowledge/access.md)? |
| Databases and concurrency | Keys, constraints, transactions, snapshots | Can the database reject [competing bookings](../../research/investigations/conflicts.md) even when both callers saw an empty room? |
| Performance and capacity | Work per operation, queues, deadlines, bottlenecks | Should a [long report](../../research/knowledge/capacity.md) take the last worker if interactive requests are due soon? |
| Distributed systems and recovery | Lost replies, replicas, sharding, competing histories | Is it safe to [retry a charge](../../research/knowledge/commitment.md), move a writer or [reopen after a failed move](../../research/knowledge/return.md)? |

## A month with a booking calendar

Imagine three short visits each week. Keep returning to the same calendar so the learner can spend each visit on one new difficulty. This is a constructed journey.

**Week 1 · What did we promise?** Decide when a request becomes a confirmation. Follow a keyboard selection through to the room actually submitted. Write down which meetings should fit together, including one ending exactly when another starts. This gives testing an independent expected answer and algorithms a precise definition of overlap.

**Week 2 · Can we trust the calendar we built?** Choose how to find the next meeting in an unsorted import. Allow cancellations and reconsider what must be kept. Follow the selected meeting's label past the next cursor read. A proof that we chose the right record assumes we still have its value. That assumption becomes a concrete promise for the reader's interface.

**Week 3 · Who can change the answer?** Let two organizers confirm from the same empty schedule. Then give three rooms only two staff so that protecting each room still permits an impossible afternoon. Finally, withdraw an assistant's booking rights while a request waits. These cases separate the rule about valid schedules, the transaction that enforces it and the permission to act.

**Week 4 · Can we trust a faster report?** A meeting with three attendees appears three times in a report that joins bookings to attendees. Does the team want bookings, attendees or occupied minutes? Agree on the unit before speeding up the query. Now suppose the report delays confirmations. Measure the work it consumes and decide whether an older copy could answer it. The confirmation still has to respect the staffing rule from week three.

## Two ways in on a busy day

### “Someone suggested sharding. What is it?”

Go straight to **Distributed systems and recovery → Sharding**. A replica keeps another copy. Sharding divides rows among writers that can accept changes independently. Moving a report to a copy might relieve reads. Splitting writes makes sense to investigate if one writer still cannot keep up.

Try the [constructed capacity example](../../research/knowledge/sharding.md). Each writer can safely handle 100 units of work in the same peak interval. Four writers would average 60 each. One customer alone needs 115. If all that customer's work stays together and costs the same, **reject sharding by customer**. Somebody still gets all 115.

That is a useful first answer. To decide whether to split at all, borrow bottlenecks from **Performance** to check what remains after cheaper fixes. Borrow transactions from **Databases** to see which records must change together. Return to distributed systems to ask whether a failed move and the next split are affordable. Isolation from another customer's failure can justify separation even with spare capacity. The [placement investigation](../../research/investigations/placement.md) gives no universal utilization threshold.

### “Should these two callers share a helper?”

Start in **Software design**. A command-line checker must reject unknown fields. An editor can still open the file and underline them. Both need the same parser. A shared `valid` flag would force them to agree on what to do.

Share the parsed value and warnings when a usable value exists. Keep rejection local. Test the boundary by changing one field rule, then changing only the editor's response. If both tools must always reject the same input under one policy, sharing that decision becomes reasonable too. This is an adaptation of the [field validation comparison](../../research/knowledge/lifetime.md#what-should-stay-shared). The small piece of theory here is how many different outcomes the interface must be able to express.

## Where this map stretches the evidence

**Relational modeling is the biggest stretch.** The fourth week's report is a proposed extension. The reviewed cases give stronger support for transactions than for everyday query design. If we include keys and joins, the first test is whether readers can predict what happens to an otherwise valid booking with *no* listed attendees.

**Keep the cost of the sequence visible.** A calendar makes technical dependencies easy to see. It barely touches people who cannot initiate a request or get a wrong decision corrected. Keep [eligibility](../../research/knowledge/access.md) and [appeals](../../research/knowledge/authority.md#who-can-correct-the-result) available as independent starting points. One month also leaves little room for network protocols, statistical inference or a full treatment of security. The [research limits](../../research/knowledge/scope.md) leave open how often these problems occur and whether readers transfer the ideas to unfamiliar work.
