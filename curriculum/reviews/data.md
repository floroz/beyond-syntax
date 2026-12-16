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

## Rendered lessons

Two fresh pairs of independent model simulations reviewed the introduction and all six revised lessons in Chrome. Each pair included a practicing engineer and an instructor. They inspected desktop and 320 px screenshots, traced code, changed each investigation and checked playback with and without motion. No human learners participated.

### First pass · `5277357`

Both traced how a third writer could lengthen the sleeve total while playback stayed at 360 seconds. On a narrow phone, the track table hid most of the publication flag needed to explain Fog. Both also lost keyboard focus at the end of a sequence. In `96f87f5` a manual step that disables its own button moves focus to replay or to the next step. Automatic playback leaves focus alone.

The learner finished with two green lights under the bench rule and then read that 92 must fail. The instructor saw an empty cache beside a fresh £60 result and wondered when the service would refill it. In `31a6af9` the prose names the trial it resumes after the reader changes a rule, report, credit or warehouse placement. The cache strip shows the instant before the editor’s lookup. The pool lock example follows a second scheduler through the wait. Combining each track ID and title keeps all four columns visible at 320 px.

### Second pass · `31a6af9` and recheck of `db8e95e`

The new pair explained why the same ten bookings cost ten table lookups or a 100,000-row scan, and how an editor could reject an old cache hit even while the cache still held it. The learner found that the verdict for four writers fell well below the controls on a phone. The instructor tried to commit 92 first with only the bench rule and found the button disabled. The bakery trial also ended too early to test the next showing.

Both rechecked the revisions. The peak result now sits beside the writer choices. The two-meter comparison shows exactly when demand reaches three. With only the bench rule either run can commit first. With the meter rule 92 waits for 81. A showing starting at 11:30 fits before noon until its reset is required. The first timeline revision wrapped the hour labels vertically. Both confirmed the corrected grid, including a 320 px check, and found no remaining material issue.

The project check and 14 scoped Chrome tests passed on the production build, including the skip path, automated accessibility checks on lesson bodies, syntax highlighting, playback focus and all eight cache trials. Separate checks covered both editions at 320 and 1280 px. SQLite reproduced the refund lookup, join totals and both booking reports, including the 900-unit correction. This review did not repeat the timing measurements or run concurrent PostgreSQL sessions.

**Human check.** Ask an engineer which scheduler can commit first and why, then add a second meter and delay one finish by a minute. Can they identify the instant that rules out the new run? On a phone, watch whether they find the full report comparison and can explain why a cache miss and a rejected hit both lead to £60.
