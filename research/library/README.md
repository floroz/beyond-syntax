# Source library

These notebooks preserve the sources, cases and calculations behind the [first curriculum](../../curriculum/README.md). The worked examples and teaching choices reflect the original editors’ interpretations. For the evidence used in the synthesis, use the [source finder](../knowledge/sources.md), including the [discovery selections](../discovery/sources/README.md) and [investigation supplements](../investigations/README.md#supporting-material).

Follow a curriculum decision’s evidence labels into its notebook. Each label belongs to one discipline. For example, 03/S1 and 06/S1 are different works. The [book list](reading-list.md) uses B numbers across the whole collection.

| Notebook | Question to bring to the sources |
|---|---|
| [01 · Problem framing](01.md) | Which observation would rule out the proposed fix? |
| [02 · Computational thinking](02.md) | What work did the cost estimate leave out? |
| [03 · Software design](03.md) | Which two legal implementations would expose an assumption in the caller? |
| [04 · Correctness and verification](04.md) | Which defect would survive the proposed test? |
| [05 · Architecture and distributed systems](05.md) | Which participant can still give an old answer after a successful write? |
| [06 · Production engineering](06.md) | Which failures disappeared from the dashboard? |
| [07 · Engineering organizations](07.md) | What else could explain the observed behavior? |
| [Cross-discipline cases](cases.md) | When can a correct local result still mislead the person making the decision? |

A research note records what the editor could inspect, what the passage establishes and what the editor inferred. Some author samples support only a narrow part of an argument. Leads and unsuccessful retrievals are retained so the next editor knows where to resume. Follow the version or date in the note when a live page has changed.

## Text available offline

These are selected passages retrieved directly from the publishers on 15 December 2026. Each file includes attribution, the source address and reuse terms. The files retain the authors’ wording with formatting changes. The other notebooks preserve original summaries, locators and links. Check the original for figures and surrounding argument.

| Selection | What to recheck | Terms |
|---|---|---|
| [GOV.UK Service Manual](text/discovery.txt) | Distinguishing a proposed solution from a problem, constraints and measures of success | [Open Government Licence 3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) |
| [Pat Morin, Open Data Structures](text/data-structures.txt) | Expected operation cost versus total resizing cost, and the merge-sort comparison bound | [CC BY 2.5 Canada](https://creativecommons.org/licenses/by/2.5/ca/) |
| [Go authors, reader implementations](text/go-reader.txt) | How the same three bytes can arrive with or without an end-of-file error in the first call | [Go licence](https://github.com/golang/go/blob/go1.23.0/LICENSE) |
| [RE2 authors, design goals](text/matching.txt) | Which input the time bound concerns and which features the engine omits | [RE2 licence](https://github.com/google/re2/blob/main/LICENSE) |
| [PostgreSQL 18 manual](text/postgresql.txt) | Conditional updates, transaction snapshots, lock timing, receipt and replay | [PostgreSQL notice](https://www.postgresql.org/docs/18/legalnotice.html) |
| [Nathen Harvey, DORA guide and history](text/delivery-metrics.txt) | How the recovery definition narrowed and which deployments count as rework | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

## Compare two sources

**What if the wording differs even inside the same research program?** DORA’s [history](https://dora.dev/insights/dora-metrics-history/) describes unplanned bug fixes in its summary. The [measurement guide](https://dora.dev/guides/dora-metrics/) specifically ties rework to a production incident. For 06.08 we use the guide’s operational definition. An unplanned fix for a defect found in staging falls outside that numerator if no production incident prompted it. In 07.05, ask what behavior a team might change if management starts rewarding that number.

**What if a system behaves exactly as designed?** GitHub’s [failover design and incident record](cases.md#failover-and-recovery) describe different promises. The first explains which coordinator may promote a new primary. The second shows what happened to writes that had yet to reach it. Reading the two together changes the question to ask at promotion time.

## Provenance and access limits

The notebooks and selections come from [the first collection](../methodology/recovery.md#recover-the-first-collection), dated 15 December 2026. Its [editorial review](../methodology/recovery.md#curriculum-review) records the original checks. Reviewers checked selected passages. One could not retrieve [07/S14](07.md#0701--who-can-move-the-deadline) independently. The two project histories illustrate possibilities and cannot establish a causal effect.

The first review also listed four reading leads for architecture. A nomination alone establishes no claim. Check [notebook 05](05.md) for what the editor actually read.

- For 05.01, Kleppmann and Riccomini, [Storage and Retrieval](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch04.html).
- For 05.08, AWS, [Caching challenges and strategies](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/).
- For 05.12, [Majority Quorum](https://martinfowler.com/articles/patterns-of-distributed-systems/majority-quorum.html) and [Consistency and Consensus](https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/ch10.html).
