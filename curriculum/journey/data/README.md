# Data Systems

A surprisingly useful question to ask about a table is “One row per what?” Ask it about what you store, then about what a query returns. The answers can differ even when the query runs exactly as written.

Start with rows, keys and the rules for changing them. Work out what a query should return before comparing ways to run it. Then consider when a result can be reused and where the underlying records should live. You can follow the examples on paper without having written SQL.

| Lesson | Question |
|---|---|
| 1. [Tables, keys and constraints](records-and-room-conflicts/lesson.mdx) | What does one row represent, and which combinations are valid? |
| 2. [Transactions and isolation](transactions-and-isolation/lesson.mdx) | What can concurrent changes do to a rule that spans rows? |
| 3. [Joins, grouping and counts](joins-and-counts/lesson.mdx) | When tables meet, how many times should each item count? |
| 4. [Indexes and query plans](indexes-and-query-plans/lesson.mdx) | How much work does a query do, and is an index worth maintaining? |
| 5. [Snapshots and cache invalidation](snapshots-and-cache-fills/lesson.mdx) | Which version of the data did a read actually see? |
| 6. [Partition keys and sharding](partition-keys-and-sharding/lesson.mdx) | How would a split distribute load and affect checks across records? |

[← Concurrency and Execution](../concurrency/README.md) · [Full sequence](../README.md) · [Performance and Scalability →](../performance/README.md)
