# Software Architecture and Design

**15% of editorial effort.**

One small service books rooms. A preview can show a free hour. **A confirmation means nobody else can book that room for an overlapping interval.** Which code gets to say yes, and what else must work before it can reply?

**Entry.** Follow a request through a handler, a function call and a stored record. Start here because a single request exposes who makes the promise. Whether two requests can keep it together is the next discipline’s question. The reservation examples below are constructed.

## Topic progression

### API contracts and responsibility

A desk clerk and a self-service client both book rooms. Give them one reservation operation that decides whether to confirm or decline. If the desk merely accepts requests for review, it can record competing proposals. Only approval needs the power to commit the room. Distinguish the rule that no two confirmations can overlap from the service target for how quickly a request gets an answer. The team needs both before it can tell whether a faster response is an improvement.

**Supported.** The [scheduling comparison](../../../research/investigations/conflicts.md#what-did-the-organizer-obtain) and [review](../../../research/review/effects.md#conflicting-claims) distinguish these promises. Choosing delayed approval for a particular workplace still needs its actual messages and evidence that organizers can wait.

### Module boundaries and coupling

Once the decision has an owner, trace what changes when adjacent bookings need a cleanup interval. Keep the conflict rule in one module that both entry points call. Keep the clerk’s display preferences outside it. A forwarding layer that still makes both callers calculate the interval leaves them coupled to the rule.

**Partial.** [Shared validation](../../../research/investigations/dependencies.md#where-sharing-stops) shows how to separate a rule from caller policy. The [design exploration](../../../research/exploration/design.md#3-which-parts-of-similar-code-should-change-together) lacks paired changes in a small service. Seek diffs for a common correction and a caller-only change, including which tests and callers needed edits.

### Shared libraries and compatibility

A shared client now serves preview and booking. Let it preserve status and classify errors. Preview can refresh automatically. Booking needs a caller that can establish whether another attempt is safe. A library upgrade can change which handler runs first even when every old handler still matches.

**Supported.** [Requests package tests](../../../research/review/interfaces.md#results-from-released-packages) demonstrate the handler change. [Kubernetes validation](../../../research/investigations/dependencies.md#where-sharing-stops) lets one consumer warn and another reject the same usable input. Establishing an actual unintended retry requires a trace of the caller’s next action.

### Synchronous calls and asynchronous handoffs

Now separate the booking from its email receipt. If a receipt may follow confirmation, the service can reply once it reserves the room and records the mail still owed. A worker takes responsibility for sending it. If the response must report mail acceptance, the caller has to wait for that evidence. Either design can start in one process.

**Partial.** [Mail acceptance](../../../research/investigations/uncertain.md#who-may-discard-the-last-copy) establishes responsibility. Compare direct sending and deferred work under the same receipt promise, measuring reply delay and outstanding receipts after a restart.

### Module or service

Decide separately whether the mailer needs its own deployment. A mailer crash that takes down bookings favors separation. A shared store that stalls both paths weakens that case. If releases always move together and separation protects no bookings, consider bringing the mailer back inside.

**Gap · highest priority.** The [extraction accounts](../../../research/exploration/design.md#where-the-remit-strains) are exploratory. [Shared resource failures](../../../research/knowledge/sharding.md#a-spare-fleet-can-still-need-isolation) concern database placement. Compare one small application before and after a split, holding handoff behavior fixed. Track coordinated releases, bookings during a mailer failure and the cost of operating each design.

## Exit to Concurrency and Execution

The engineer can defend a boundary, name the caller behavior it protects and identify a change that would justify removing it. **Concurrency and execution** picks up when two handlers both see the room free. A shared function alone cannot settle which one wins. For the first comparison, give the service a temporary hold that lasts only while that process runs. Defer a firm extraction recommendation until the later comparisons. Return in Data Systems for enforcement across writers, Performance for the cost of waiting, Distributed Systems for lost replies and retries, and Reliability for independent releases and recovery.

[All six disciplines](README.md) · [Concurrency and Execution →](concurrency.md)
