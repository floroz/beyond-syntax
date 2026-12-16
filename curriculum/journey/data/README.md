# Data Systems

Two request handlers each saw a free room. You can make them take turns inside one process, but tomorrow an import will approve requests from another process. Where does a decision become binding for everyone?

Follow one fictional reservation desk from the first approval to a proposal for a second database. A **receipt** means the desk owes a decision. It claims no room. A **confirmation** grants exclusive use of that room once the allocation commits. The interval includes its start and excludes its end, written `[start, end)`. A session ending at 11:00 leaves the room free at 11:00. Taught sessions can also require the same instructor. The lessons change one obligation at a time and state the assumptions needed to start anywhere.

| When you need to… | Start here |
|---|---|
| Prevent overlapping bookings without blocking compatible ones | 1. [Keys, records and room constraints](records-and-room-conflicts.md) |
| Explain how two complete transactions oversold a shared resource | 2. [Transactions, ACID and isolation](transactions-and-isolation.md) |
| Find the extra hours or missing rooms in a report | 3. [Joins, grouping and result cardinality](joins-and-counts.md) |
| Decide whether an index earns its cost | 4. [Indexes and query plans](indexes-and-query-plans.md) |
| Investigate an old answer after a successful write | 5. [Snapshots, caching and invalidation](snapshots-and-cache-fills.md) |
| Answer “Should we shard?” or reject a proposed key | 6. [Partition keys, skew and sharding](partition-keys-and-sharding.md) |

## Take a design to the next discipline

Start with one database. Say which two claims it must never accept together. Show that the occupancy report counts every booking once, including bookings with no guests. Name one read that may move to a copy and one that needs a fresh decision. If someone proposes a split, draw which writer gets the busiest hall and which writer can refuse a second claim on its instructor.

Take the remaining report and booking traffic into **Performance and Scalability** to measure which work delays confirmations. **Distributed Systems** returns to decisions spanning writers. **Reliability and Production Engineering** covers moving and recovering the live service.

[← Concurrency and Execution](../concurrency/README.md) · [All six disciplines](../README.md) · [Performance and Scalability →](../performance/README.md)
