# Data Systems · Transfer review

The questions below are proposed transfer checks. They describe the reasoning the examples are designed to elicit. No reader responses are claimed. Measurements belong to the linked research in the essays. The schedule, catalog, prices and placement workloads are constructed examples.

The introduction’s returns query makes one row’s meaning tangible. Asking about a duplicate refund then separates the ability to identify a copy from the need to enforce a rule about it.

## [Tables, keys and constraints](../journey/data/records-and-room-conflicts/lesson.mdx)

Keep the two signs to expose the unintended update. A movable reservation alone asked learners to schedule the screen. The new constraint switch compares what the database accepts with what the screen can actually play.

**Transfer check.** Two teams can use the same project name. A rename must affect one project and keep names distinct within a team. Which fields identify the target and which combination must be unique? Look for an immutable project ID alongside a constraint on team and name.

## [Transactions and isolation](../journey/data/transactions-and-isolation/lesson.mdx)

Separate all-or-nothing writes from isolation up front. Keep the two private approvals and the choice of enforcement, then show why the waiting insert can still succeed.

**Transfer check.** Two doctors each see another doctor on call and update different rows to go off duty. What forces their decisions to compete? Look for a protected fresh read of the shared roster or a serializable decision with a retry. Rolling back a failed individual update alone leaves the risk intact.

## [Joins, grouping and counts](../journey/data/joins-and-counts/lesson.mdx)

Name the grain of a row and inspect which IDs reach the sum. Keep the duplicate and missing track visible and compare the three methods after adding a writer. Give all totals in prose too.

**Transfer check.** A report joins invoices to both line items and payments. An invoice has three items and two payments. Which rows does the sum receive? Look for six pairs and a separate aggregation of each detail table to invoice grain before joining.

## [Indexes and query plans](../journey/data/indexes-and-query-plans/lesson.mdx)

Replace ID arithmetic with two physical questions about matching and fetching. Keep the fee lookup, both selectable plans and both report sizes. Preserve the measured conditions.

**Transfer check.** An activity feed filters by account and date. A new export asks for every account on one date. Which index order would you test, and which columns still require table lookups? Compare measured plans and write cost under both workloads.

## [Snapshots and cache invalidation](../journey/data/snapshots-and-cache-fills/lesson.mdx)

Explain acceptable versions before the stalled reply. Keep independent controls for event order, cache admission and the editor’s answer. Give the skipped comparison explicitly.

**Transfer check.** A member loses access to a private file. Is it enough to invalidate the cache and check the revision on the administrator’s confirmation screen? Specify when revocation must apply to the member. Look for an authoritative check or equivalent guarantee on the protected read, including the fallback if it fails.

## [Partition keys and sharding](../journey/data/partition-keys-and-sharding/lesson.mdx)

Keep both claims on one tent visible. Extend the placement exercise so learners can change the partition key as well as add writers. The split preserves total work and changes which records travel together.

**Transfer check.** A messaging service splits by team. One large team exceeds a writer’s capacity. Could it split by channel? Check the largest channel and identify operations such as a team-wide limit that would still need coordination. Measure the busiest writer after allowing for that work.
