# Software Architecture and Design

A customer wants the last room. The desk clerk and the self-service site can both answer. If the customer buys a train ticket on the strength of the reply, which part of your program can make good on it?

Follow a single booking through five design decisions, or start with the question your team is facing. You only need to be able to follow a request through a function call to a stored record.

| When you need to… | Read |
|---|---|
| Decide what a successful reply lets someone do | 1. [API contracts and responsibility](api-contracts.md) |
| Change a rule without chasing every caller | 2. [Module boundaries and coupling](module-boundaries.md) |
| Review an upgrade that still passes the type checks | 3. [Shared libraries and behavioral compatibility](library-compatibility.md) |
| Reply while work is still outstanding | 4. [Synchronous calls and asynchronous handoffs](asynchronous-handoffs.md) |
| Decide whether a worker deserves a separate deployment | 5. [Process and service boundaries](service-boundaries.md) |

## What should survive a change?

Try removing a boundary you chose. Which customer promise breaks, which test has to change, or which failure spreads? If you can name none, look at the work you're doing to keep that boundary.

Even with one function responsible for every decision, two callers might both get past its first line before either finishes. Next, let the desk place a **temporary hold** while it checks a request. The hold lasts at most as long as one running process. Can two handlers in that process both claim the same room?

[All six disciplines](../README.md) · [Continue to Concurrency and Execution →](../concurrency/README.md)
