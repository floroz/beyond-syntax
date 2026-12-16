# Selected primary passages · 15 December 2026

The Phase 1 lead retrieved the linked public sources after the independent investigations. Report references point to the source records in [Practice](../practice.md) and [Principles](../principles.md), which give dates, locators, scope and limits. These selections preserve parts of the underlying material for checking the notes. Each file identifies its author, URL, changes, reuse terms and the SHA-256 of the response before extraction. A future response from a live page may differ.

| Passage | Report notes | Source |
|---|---|---|
| [Improving accessibility on GOV.UK search](search-feedback.txt) | Principles E1 | [Alice Bartlett, Government Digital Service](https://technology.blog.gov.uk/2014/08/14/improving-accessibility-on-gov-uk-search/) |
| [Improving forms with new radios and checkboxes](form-controls.txt) | Principles E2 | [Robin Whittleton, Government Digital Service](https://technology.blog.gov.uk/2016/12/13/improving-forms-with-new-radios-and-checkboxes/) |
| [Date input](date-input.txt) | Practice E1 | [GOV.UK Design System team](https://design-system.service.gov.uk/components/date-input/) |
| [Dates](dates.txt) | Practice E2 | [GOV.UK Design System team](https://design-system.service.gov.uk/patterns/dates/) |
| [Names](names.txt) | Practice E3, Principles E3 | [GOV.UK Design System team](https://design-system.service.gov.uk/patterns/names/) |
| [Objects/listsort.txt, tag v3.12.0](listsort.txt) | Practice E4 | [CPython project](https://raw.githubusercontent.com/python/cpython/v3.12.0/Objects/listsort.txt) |
| [Working with Errors in Go 1.13](wrapping-errors.txt) | Practice E5 | [Damien Neil and Jonathan Amsterdam](https://go.dev/blog/go1.13-errors) |
| [Many Small Queries Are Efficient In SQLite](query-cost.txt) | Practice E6, Principles E10 | [SQLite project](https://www.sqlite.org/np1queryprob.html) |
| [13.2. Transaction Isolation, PostgreSQL 17](transaction-isolation.txt) | Practice E7, Principles E7 | [PostgreSQL Global Development Group](https://www.postgresql.org/docs/17/transaction-iso.html) |
| [Photo picker](media-access.txt) | Practice E12 | [Android Developers](https://developer.android.com/training/data-storage/shared/photo-picker) |
| [Go Telemetry](telemetry.txt) | Practice E13 | [The Go project](https://go.dev/doc/telemetry) |
| [Fixing For Loops in Go 1.22](loop-preview.txt) | Practice E14, Principles E9 | [David Chase and Russ Cox](https://go.dev/blog/loopvar-preview) |
| [Go 1.22 Release Notes](loop-release.txt) | Practice E15, Principles E9 | [The Go project](https://go.dev/doc/go1.22) |
| [How SQLite Is Tested](sqlite-testing.txt) | Practice E16 | [SQLite project](https://www.sqlite.org/testing.html) |
| [A highly-available move operation for replicated trees, publication record](tree-publication.txt) | Principles E6 | [Martin Kleppmann](https://martin.kleppmann.com/2021/10/07/crdt-tree-move-operation.html) |
| [Proposal: Less Error-Prone Loop Variable Scoping](loop-proposal.txt) | Principles E8 | [David Chase and Russ Cox](https://go.googlesource.com/proposal/%2B/master/design/60078-loopvar.md) |

## Preservation decisions

The GOV.UK selections carry the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) attribution. The [Go site notice](https://go.dev/copyright) distinguishes article text from source code. The separate [proposal repository licence](https://go.googlesource.com/proposal/+/master/LICENSE) accompanies the proposal passage. The [PostgreSQL 17 legal notice](https://www.postgresql.org/docs/17/legalnotice.html) accompanies the manual passage.

The [Python licence](python-license.txt) comes from [the matching v3.12.0 tag](https://raw.githubusercontent.com/python/cpython/v3.12.0/LICENSE). The [Apache licence](apache-2.0.txt) comes from [the Apache Software Foundation](https://www.apache.org/licenses/LICENSE-2.0.txt) and accompanies the [Android documentation](https://developer.android.com/license). Trailing whitespace and outer blank lines have been removed from the licence files.

The [SQLite dedication](https://www.sqlite.org/copyright.html) covers deliverable documentation. Both SQLite responses matched the corresponding files byte for byte in the [3.55.0 documentation distribution](https://www.sqlite.org/2026/sqlite-doc-3550000.zip). Its SHA3-256 matched the [published digest](https://www.sqlite.org/download.html) on the retrieval date, `0d721b097fd32bd7934905143652334c48d2b5ecd56f3af14041366cb48b36a5`. The selections omit the Fossil trace and proprietary harnesses.

The replicated-tree publication page grants reuse of its own text. The linked paper has separate publication rights. For that PDF, the anonymous-review PDF and the other research material without an established redistribution grant, the independent reports preserve URLs, locators, original evidence notes and access limits. The selected passages omit artwork, screenshots, third-party comments and embedded demonstrations.
