# Beyond Syntax · curriculum

[Browse all 41 lessons](journey/README.md) · [Choose a four-week route](journey/month.md) · [Try the closing incident](journey/reopening/lesson.mdx)

A code review gets interesting when two reasonable designs make different promises. A faster reply might leave work unfinished. An extra copy can make reads cheaper while changing what they show. How do you decide which cost to take?

Each lesson gives you a problem you can solve on its own. Make a prediction, follow the worked example and look for the change that would make you choose differently. The full sequence starts with a single call and builds toward decisions about a running system under failure.

[Review the interactions](journey/README.md#reviewing-the-interactions) alongside the questions they explore.

| Discipline | Share of editorial effort | Starting question |
|---|---:|---|
| 1 · [Software Architecture and Design](journey/architecture/README.md) | 15% | What can a caller rely on? |
| 2 · [Concurrency and Execution](journey/concurrency/README.md) | 10% | What can run while an operation waits? |
| 3 · [Data Systems](journey/data/README.md) | 15% | Can you explain every row in the result? |
| 4 · [Performance and Scalability](journey/performance/README.md) | 15% | Which resource limits useful work? |
| 5 · [Distributed Systems](journey/distributed/README.md) | 20% | What can you know about work on another machine? |
| 6 · [Reliability and Production Engineering](journey/reliability/README.md) | 25% | What can keep running while you recover? |

## Evidence and earlier drafts

The [engineering articles](../research/knowledge/README.md) and [evidence register](../research/extensions/README.md) document the source material and its limits. The [original topic maps](discovery/topics/README.md) and [technical reviews](../research/extensions/review/README.md) describe an earlier draft built around a reservation service. Their examples and navigation notes refer to that draft. The current lessons use independent cases. Their pace and effectiveness still need testing with practicing engineers.
