# Data Systems review

## Manuscripts

Two fresh pairs of independent model simulations read the introduction and all six lessons with editorial notes and media removed. Each pair included a practicing engineer new to the subject and a database instructor. No human learners participated.

### First reading · draft of `bf2a127`

Both readers could explain why the same track appeared twice and why two writers could each sell the last tent. Both spotted that an approval update could match no pending submission and the example would still commit a run. They also had to guess how SQLite found booking 50007 in an index defined on room and start time.

In `e705b29` the scheduler requests the approved ID and rolls back if it gets none. The index lesson derives the ID from the booking order and explains why SQLite carries it in the index. The editor’s minimum revision and the checkout price check now have separate cutoffs. The first pair read the index draft just before its plan-reading note was added.

### Second reading · `e705b29` and recheck of `c46b69e`

Both readers wanted to see how the database admits a showing starting at 11:00 when another ends then. Both also asked whether the shopper could still receive a price the cache refused to store.

The revision constructs the half-open timestamp range in the constraint, distinguishes cache insertion from answering the caller and explains when a waiting scheduler takes its snapshot. The SQLite example names its version, statistics collection and measurement conditions. The fixture stays in the [experiment record](../../research/extensions/data.md#query-plans). Both readers rechecked all seven texts. The learner fitted an 11:00–12:00 showing between two existing ones and rejected 12:01. They also traced a delayed reply at 42 after invalidation at 43. Neither reader identified a remaining material issue.

### Verification

The seven archives in `b6d3ff4` match their predecessors byte for byte. SQLite reproduced the joined rows and totals, both index plans and the 900-unit correction. Node ran the cache example with delayed replies, out-of-order invalidations and eviction. Single-session PGlite checks covered the refund, moves, range boundaries, approval and rollback, pool lock and conditional stock claim. Concurrent waits were checked against PostgreSQL’s documented behavior. We did not reproduce a live two-session race or repeat the historical timing experiments.

The project check passed. Chrome checked the introduction, outlines, original exercise counts and edition navigation at 320 and 1280 px. The narrow-phone code test covers all seven revised manuscripts.

**Human check.** Give an engineer a new request that fits exactly between two bookings. Ask which rule protects it if another writer races to take the slot. Then have them explain who could still receive an old price after a cache refuses to store it.
