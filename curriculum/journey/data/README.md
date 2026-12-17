# Data Systems

How do you change one record without accidentally changing another? See how the way you store data affects every edit and every report.

[Start with the introduction](introduction.mdx)

| Lesson | Question |
|---|---|
| 1. [Tables, keys and constraints](records-and-room-conflicts/lesson.mdx) | How do you move just one of two identical offers? |
| 2. [Transactions and isolation](transactions-and-isolation/lesson.mdx) | Could two schedulers book the same power meter at once? |
| 3. [Joins, grouping and counts](joins-and-counts/lesson.mdx) | How do you stop a join from counting the same minutes twice? |
| 4. [Indexes and query plans](indexes-and-query-plans/lesson.mdx) | Why use an index for one room but scan the table for a whole building? |
| 5. [Snapshots and cache invalidation](snapshots-and-cache-fills/lesson.mdx) | Why does the shop still show the old price after a sale starts? |
| 6. [Partition keys and sharding](partition-keys-and-sharding/lesson.mdx) | Can two shops share stock safely if you split their orders across databases? |

[← Concurrency and Execution](../concurrency/README.md) · [Full sequence](../README.md) · [Performance and Scalability →](../performance/README.md)
