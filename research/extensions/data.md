# Which reservation facts must stay together?

16 December 2026 · [Evidence register](README.md) · [Earlier conflict analysis](../investigations/conflicts.md)

A schedule, an occupancy report and a lookup by time need different units of work. Only the first decision confers the right to occupy a room. The other two can be wrong even when every reservation is valid.

## Schedule ownership

**Documented case [Bayou].** Xerox PARC's scheduler could show a disconnected organizer an obsolete calendar. The authors explain why detecting concurrent changes to an entire file can flag unrelated reservations, while detecting changes to individual records can miss a collision. They allowed tentative assignments to move. The following comparison strengthens that promise to a firm yes after authoritative commit. It is a design derivation, with no measured throughput comparison between storage engines.

**Same starting state.** Minutes are integers on one timeline. Each row has an immutable global ID, one existing room, a nonempty half-open interval and a mandatory status. Only active claims occupy time. Guest registrations are independent of room capacity and impose no scheduling constraint. All edits below concern the same starting records unless indicated.

| ID | Room | Minutes | Status | Registered guests |
|---|---|---|---|---|
| r1 | A | [600,660) | active | g1, g2 |
| r2 | A | [660,720) | active | none |
| r3 | B | [630,690) | active | g1 |
| r4 | C | [600,660) | cancelled | none |

Two designs both keep one authoritative copy. **Embedded** stores a bounded room schedule with a revision and an array of reservations, each still carrying an ID. **Keyed** stores one row per reservation referencing a room. Give the embedded design a lookup on nested IDs and the keyed design a room/time access path. Either can build a separate read model. Counts below describe logical owners, not bytes transferred or underlying page writes.

| Same operation | Embedded schedule | Keyed reservations |
|---|---|---|
| Open A for this window | One owner supplies both entries. Fetching the entire schedule can bring unrelated history. | Retrieve two matching claims, plus room data if needed. Returning a complete empty room still needs the room inventory. |
| Find r1 with no room supplied | Nested index locates A, then select the array member. Without that index or a directory, search schedules. | The primary key identifies one reservation. Room details still require a lookup. |
| Move r1's start to 615 while another editor cancels r2 | With a revision check on A, only one replacement from the old revision can win. Re-read and reapply the other intent. An unconditional replacement can erase the winner. | Separate version checks can accept both compatible edits. A check on r1 alone cannot protect a contested interval. |
| Extend r1 to 675, cancel r2, retry the extension | First reject the extension. Mark r2 cancelled by ID and preserve its history. Revalidate the extension against the new array and accept. | Same outcomes. Updating status releases the contested time in the active set. Reinstating r2 now conflicts. |
| Move r1 to B at its original time | Conflicts with r3. Even a legal move must remove from one owner and add to another atomically, or expose a gap or duplicate. | One row changes its room reference after validation. The target's conflicting claim must still block the move. |

**Enforcement [Documents, Atomicity, Unique, Ranges, DDL].** Reject missing fields, invalid statuses and reversed or empty intervals. Exclude the current ID when editing. For two active claims in one room, reject exactly when `old.start < new.end AND new.start < old.end`. Adjacent r1 and r2 pass. A new [615,630) inside r1 has a different start and ID and still fails. Two writers starting from a free C can independently propose [600,660) and [630,690). Distinct keys let both inserts through in the absence of another rule.

* For one room document, validate the entire proposed state against revision v and atomically replace only if the stored revision is v, advancing it on every successful mutation. On mismatch, re-read and validate again. This assumes one document per contested schedule, an enforced writer protocol and no revision reuse. Check IDs within the array too. A MongoDB unique multikey index can permit repeats inside one document. Cross-owner moves need multi-document coordination. Splitting by day introduces the same issue for overnight bookings.
* For PostgreSQL 18, one concrete choice uses non-null integer endpoints, `CHECK (start_min < end_min)`, a primary key, a room foreign key, a checked non-null status and `btree_gist` for room equality. Add `EXCLUDE USING gist (room_id WITH =, int4range(start_min,end_min,'[)') WITH &&) WHERE (status='active')`. This guards inserts, time changes and reactivations. A separate version condition can reject a stale edit to the same ID. This is derived from the documented constraint, not exercised on a local PostgreSQL server. The SQLite index below supplies no such guarantee.

**Decision.** Prefer embedding when a small bounded schedule is read, changed and retired together and retrying an unrelated edit is cheap. Prefer keyed claims when IDs outlive the room assignment, edits frequently target different entries, or history grows independently. Measure conflicts on disjoint edits, lookup mix and schedule growth before choosing on cost. If the promise becomes tentative, a later reconciliation like Bayou's is a genuine alternative.

## Occupancy totals

**Question.** For every inventoried room, how many active bookings intersect [600,720), how many room-minutes do they occupy inside it, and how many registrations belong to them? The result has one row per room. It describes reserved time, not measured attendance. Non-overlap makes the sum of clipped durations equal the occupied union. If concurrent events can share a room, merging intervals is required for occupied minutes.

**Independent check.** In the starting ledger A has two adjacent 60-minute claims and B one 60-minute claim. C has only a cancellation. There are three eligible IDs and 180 room-minutes out of 360 available. The registration ledger separately contains (r1,g1), (r1,g2), (r3,g1), so three links represent two people. A guest present on two bookings counts twice for registration volume. The keys are `room(id)`, `reservation(id)` and `registration(reservation_id,guest_id)`. Require non-null IDs, valid parent references and uniqueness of each pair.

**Measured in SQLite [Select, Aggregates].** With the four records above, matching room to reservation by room ID and reservation to registration by reservation ID yields these intermediate rows.

| Join after filtering eligible reservations | A | B | C |
|---|---|---|---|
| Inner joins | r1/g1, r1/g2 | r3/g1 | absent |
| Left joins from inventory | r1/g1, r1/g2, r2/null | r3/g1 | null/null |

The inner join appears to give A two bookings and 120 minutes by counting r1 twice and dropping r2. Left joins keep r2 but now `count(e.id)` gives three and summing durations gives 180 for A. `count(*)` gives C one, counting a placeholder. Filtering on active status in the final `WHERE` would discard C. Distinct IDs repair just the count. `sum(DISTINCT duration)` gives 60 for A because the two real bookings last equally long.

Aggregate registrations once per reservation before joining. SQLite's two-argument `min` and `max` here bound each duration to the window.

```sql
WITH eligible AS (
  SELECT id, room_id, min(end_min,720) - max(start_min,600) AS minutes
  FROM reservation
  WHERE status='active' AND start_min<720 AND end_min>600
), guests AS (
  SELECT reservation_id, count(*) AS n
  FROM registration GROUP BY reservation_id
)
SELECT m.id, count(e.id), coalesce(sum(e.minutes),0), coalesce(sum(g.n),0)
FROM room m
LEFT JOIN eligible e ON e.room_id=m.id
LEFT JOIN guests g ON g.reservation_id=e.id
GROUP BY m.id ORDER BY m.id;
```

| Observed room | Bookings | Minutes | Registrations |
|---|---:|---:|---:|
| A | 2 | 120 | 2 |
| B | 1 | 60 | 1 |
| C | 0 | 0 | 0 |

Running again with r1 starting at 570, r2 ending at 750 and an added active C reservation starting at 720 returned the same three rows. Clipping and strict intersection matter independently. Preaggregation cannot correct duplicate source links. Without the pair key, another (r1,g1) would raise A's registration total to three. If repeated signups are legitimate, define what one registration means before deduplicating. A guest roster legitimately uses one row per link. A second correct room report could compute booking totals and registration totals separately by room and left join both to inventory, at the cost of keeping their eligibility rules identical.

## Query plans

**Observed choice.** A bare predicate with a room-and-start index won the narrow lookup. The broad report ran faster with a table scan even though the planner chose the index and that plan executed fewer virtual machine instructions. A second index carrying the fee reversed that broad result against its own scan. The experiments below separate expression work, access path and index maintenance.

### Read experiment

On 16 December 2026 the local Apple SQLite shell reported 3.54.0, source ID `2026-04-09 12:25:13 8fa8248e303219400c646a885e36dfc52eae33d83f4412e3f369b2be5373aapl`. It supported statement scan status, DBSTAT and DBPAGE. `PRAGMA compile_options` did not list STAT4. This is a separate synthetic fee report on one in-memory database. Its time filter means **starts in the window**. A booking beginning earlier and continuing into the window would be missed by this query.

```sql
PRAGMA page_size=4096;
PRAGMA auto_vacuum=NONE;
PRAGMA temp_store=MEMORY;
CREATE TABLE booking(id INTEGER PRIMARY KEY, room INTEGER NOT NULL, start_min INTEGER NOT NULL, end_min INTEGER NOT NULL, fee INTEGER NOT NULL);
WITH RECURSIVE seq(i) AS (VALUES(0) UNION ALL SELECT i+1 FROM seq WHERE i<99999)
INSERT INTO booking SELECT i+1, 1+i%100, (i/100)*60, (i/100)*60+30, 100+i%7 FROM seq;
ANALYZE;
```

Each room has 1,000 half-hour reservations at hourly intervals, interleaved by room in ID order. Keep the same projection, `SELECT count(*),sum(fee) FROM booking WHERE …`, and two workloads.

* Narrow uses `room=7 AND start_min>=30000 AND start_min<30600`. Ten hourly starts in one room returned **10 and 1,028**.
* Broad uses `room BETWEEN 1 AND 90 AND start_min>=0 AND start_min<60000`. Ninety rooms times 1,000 starts returned **90,000 and 9,270,001**.

For the expression control, replace each predicate reference to `room` and `start_min` with `room+0` and `start_min+0`. This deliberately redundant arithmetic preserves these generated integer values and integer comparisons. Rewriting arbitrary expressions on mixed types needs a separate equivalence check. Both forms gave identical counts and sums on each workload.

Run both forms before and after `CREATE INDEX by_room_start ON booking(room,start_min)` followed by `ANALYZE`. Repeat with `booking NOT INDEXED` to force the scan control [Optimizer, Control]. With no secondary index both forms scanned and had exactly the counters of their respective scans below. With the index present the expressions still scanned. Bare predicates selected the index unless constrained to scan. All six timed cases below use the same populated, indexed database.

| Workload and plan | Loop estimate | Entries visited | Pager hits | VM steps | Median ms |
|---|---:|---:|---:|---:|---:|
| Narrow, +0 scan | 81.9K | 100,000 | 466 | 404,546 | 2.107 |
| Narrow, bare scan | 24.5K | 100,000 | 466 | 303,045 | 1.866 |
| Narrow, bare index | 15 | 10 | 25 | 77 | 0.0175 |
| Broad, +0 scan | 81.9K | 100,000 | 466 | 1,310,016 | 6.480 |
| Broad, bare scan | 81.9K | 100,000 | 466 | 1,030,016 | 5.431 |
| Broad, bare index | 1,408 | 90,000 | 180,294 | 900,018 | 19.455 |

**How to read the counters [Profile, Scan, Cache, Steps, Shell].** Use `.scanstats est` and `.stats on`, first issuing `SELECT 1` to clear accumulated cache counts. Each access loop ran once. The estimate is the shell's displayed estimate for loop output and the observed count is entries examined. A residual filter can separate those quantities dramatically. Neither is the final single aggregate row. Pager hits include repeated references to the same page. They do not measure unique pages or physical reads. VM steps count instructions of unequal cost. For timing, rebuild the indexed fixture in a fresh memory shell, disable instrumentation except `.timer on`, warm up once in table order, then rotate the six statements left by one each round for 12 rounds. Medians use shell real times including statement overhead. Narrow indexed times ranged from 0.011 to 0.047 ms. Broad indexed times ranged from 18.995 to 21.206 ms versus 5.278 to 7.274 ms for the bare scan. These are local observations, with no tail or disk-latency claim.

**Interpretation.** Removing arithmetic reduced work even with a scan. The narrow search bounded both room and time. The broad search bounded only room, then needed fees outside the index. The index's 90,000 qualifying entries were about 64 times the estimate. Repeated table lookups are consistent with the hit count and timing. They do not establish which CPU or memory cost dominated. To separate predicate shape from selectivity, changing only `room=7` to `room BETWEEN 7 AND 7` kept the ten answers but the index search used only room bounds, visiting 1,000 entries with 28 pager hits and 6,048 VM steps. Thus the original narrow and broad workloads vary in both shape and fraction selected. They cannot establish a universal crossover percentage.

### Maintenance experiment

**Measured [Pages, Images].** Before writes, `SELECT name,count(*),sum(pgsize) FROM dbstat GROUP BY name` showed 465 table pages (1,904,640 bytes) in both cases. The additional index occupied 325 pages (1,331,200 bytes), about 70% of the table's allocated space. Those sizes exclude schema and statistics pages. Each row below is a separate transaction on the original data, rolled back before the next. Every operation affected 1,000 rows.

**Allocation control [Format].** The shell reserved 12 bytes per page, leaving 4,084 usable. Check header byte 20 with `SELECT substr(hex(data),41,2) FROM sqlite_dbpage WHERE pgno=1` (hex `0C`). Python’s SQLite backup had zero reserved and 460 table pages plus 324 index pages. To isolate the layout, create an empty file in Python with `PRAGMA auto_vacuum=NONE` and `VACUUM`, close it, then use `.open --deserialize FILE` in the same Apple shell before running the fixture. The header stayed at zero. Counts switched to 460 and 324 with identical total payloads of 1,289,100 and 1,011,005 bytes. The original shell layout had three internal table pages versus one in this control. A matching source ID and nominal page size do not imply equal usable space. The table below uses the shell default.

| Mutation | VM steps without / with index | Table pages changed without / with | Additional index pages changed |
|---|---:|---:|---:|
| Increment fee for IDs 10001–11000 | 15,013 / 15,013 | 5 / 5 | 0 |
| Increment both endpoints by one minute for those IDs | 17,013 / 29,014 | 5 / 5 | 105 |
| Append the next 1,000 generated rows | 21,011 / 28,012 | 7 / 7 | 398 |

For the insert, generate `i=100000…100999` by the same rule into a temporary `incoming` table first. Measure `INSERT INTO booking SELECT * FROM incoming`. For the other cases use `UPDATE booking SET fee=fee+1` or `UPDATE booking SET start_min=start_min+1,end_min=end_min+1`, each with `WHERE id BETWEEN 10001 AND 11000`. Record VM steps for the mutation alone. Before each series save `CREATE TEMP TABLE saved AS SELECT pgno,data FROM sqlite_dbpage('main')`. Recreate that snapshot after adding the index. After each mutation, before rollback, compare final page images with this read-only query.

```sql
SELECT s.name, count(*)
FROM sqlite_dbpage('main') d JOIN dbstat s ON s.pageno=d.pgno
LEFT JOIN saved ON saved.pgno=d.pgno
WHERE d.data IS NOT saved.data GROUP BY s.name;
```

Counts include newly allocated pages, so the insert can change more index pages than existed initially. It also changed page 1, attributed to `sqlite_schema`, in both cases. These are net changed or added page images belonging to the named trees. They omit intermediate rewrites and measure neither bytes flushed nor journal traffic, commit delay or durability.

### Hold the query shape fixed

**Measured [Cover, Cache].** Repeat the same fixture in two fresh shell databases, one with the original index, the other with `(room,start_min,fee)` instead. Run `ANALYZE` after index creation. Only vary the final room K in `room BETWEEN 1 AND K AND start_min>=0 AND start_min<60000`. The projection is always the same count and fee sum. Compare each chosen plan with its own `NOT INDEXED` scan. The wider index covers both filtering and output, so the search no longer needs the table. Both searches visited 1,000 × K entries. Both scans visited 100,000.

| K | Count | Fee sum | Scan misses, either file | Room/start misses | Covering misses |
|---:|---:|---:|---:|---:|---:|
| 1 | 1,000 | 102,998 | 465 | 469 | 6 |
| 10 | 10,000 | 1,029,998 | 465 | 498 | 39 |
| 50 | 50,000 | 5,149,998 | 465 | 627 | 187 |
| 90 | 90,000 | 9,270,001 | 465 | 757 | 336 |

Use a file per design and a new shell connection **per query and plan**. Set `mmap_size=0` and `cache_size=-8192`, run `SELECT count(*) FROM sqlite_schema`, enable `.stats on`, run `SELECT 1` to reset counts, then enable `.scanstats est` and run each statement twice. All paths returned the shown pairs. Each immediate repeat had zero pager misses. The OS may already have cached both files. These are SQLite cache misses, with no count of physical device reads. Even one room spread through the season touches much of the ledger.

**Separate warm timings.** In a fresh in-memory shell per design, use the earlier timing procedure with four statements in order (K=1 search and scan, then K=90 search and scan), rotating left for 12 rounds. Medians in milliseconds follow. Compare within each pair since the two designs ran separately.

| Index | K=1 search / scan | K=90 search / scan |
|---|---:|---:|
| Room/start | 0.267 / 2.078 | 20.161 / 5.595 |
| Room/start/fee | 0.073 / 2.116 | 4.581 / 5.574 |

The covering index occupied 374 pages. The earlier fee-only mutation changed five table pages and 104 covering pages, versus five and zero with the narrower index. The faster broad read comes with a new cost for fee editors.

### Include commit in the write comparison

**Measured [Settings].** Python 3.9.6, SQLite 3.54.0, macOS arm64, 16 December 2026. For each mutation build three fresh local files from the generator, with no secondary index, the two-column index or the covering index. Analyze after creation. Read back identical settings of 4,096-byte pages, `journal_mode=WAL`, `synchronous=FULL`, `fullfsync=ON`, `wal_autocheckpoint=0` and `cache_size=-8192`. Read all bookings once. In each file alternate adding and subtracting one on IDs 10001–11000, starting with addition. Time from before `BEGIN IMMEDIATE` through the return from `COMMIT` using `perf_counter_ns`. Use a single parameterized update per batch. Rotate the first file by one each round, discard two warm-up rounds and retain 24 per file.

| Batch of 1,000 edits | No index, median ms (range) | Room/start | Room/start/fee |
|---|---:|---:|---:|
| Fee only | 0.58 (0.48–1.21) | 0.68 (0.49–1.12) | 1.83 (1.68–2.34) |
| Both endpoints | 0.91 (0.51–1.19) | 2.12 (1.73–2.43) | 2.17 (1.76–2.85) |

Outside each timer check the affected count and compare all 1,000 rows with their expected values. After reopening, all six files passed `integrity_check` and matched all 100,000 original rows. This run excludes checkpoints from the timed path, concurrent traffic, crashes and power loss. Identical sync settings provide a matched comparison, without independently testing storage guarantees. The small fee difference between no index and room/start falls within overlapping ranges. Do not rank those two on that evidence or combine these batch timings with the memory read medians to predict throughput.

**Decision boundary.** Test the narrow index for frequent desk searches. For finance alone, compare the simple scan with the covering design under the actual fee-change rate and storage budget. A mix heavy in reschedules could favor no additional index. Recheck on the deployed build with real distributions, caching, checkpoint work and concurrent writers before fixing any plan.

## Reading notes

All sources accessed publicly on **16 December 2026**. These are original notes on the specified passages, with partial access by section. Undated web manuals refer to the live versions accessed that day. No distribution rights assumed for the paper or MongoDB pages. PostgreSQL references link to the project manual without reproducing its text. For SQLite, the project's [SQLite Copyright](https://sqlite.org/copyright.html), “SQLite Is Public Domain”, updated 12 January 2026, describes the dedication of deliverable code and documentation and distinguishes build scripts. SQLite material below is condensed and applied to new queries. The measurements and SQL fixtures here are original.

### Reservation contracts

* **[Bayou]** Douglas B. Terry, Marvin M. Theimer, Karin Petersen, Alan J. Demers, Mike J. Spreitzer and Carl H. Hauser, Xerox PARC, [Managing Update Conflicts in Bayou, a Weakly Connected Replicated Storage System](https://pages.cs.wisc.edu/~ra/Classes/739-sp20/papers/terry95managing.pdf), 1995. Wisconsin-hosted scan, §2.1, §4 opening calendar example, §6 discussion of disconnected non-primary servers. Stale calendars can produce provisional claims. File and record conflicts each misclassify some updates. This establishes the semantic issue, without a performance comparison of the two proposed schemas.
* **[Documents]** MongoDB, [Best Practices for Data Modeling in MongoDB](https://www.mongodb.com/docs/manual/data-modeling/best-practices/), embedding versus referencing scenario table and “Enforce Data Consistency”. Co-querying, co-updating and common archival favor embedding. Independent writes, large collections and unbounded growth favor separate records. This is workload guidance without a threshold.
* **[Atomicity]** MongoDB, [Atomicity and Transactions](https://www.mongodb.com/docs/manual/core/write-operations-atomicity/), opening concurrent update examples and multi-document discussion. A single-document conditional mutation tests the matching state. A predicate on an unchanged ID alone permits a later overwrite. Multi-document writes need an explicit atomicity strategy. None of these operations supplies the overlap predicate by itself.
* **[Unique]** MongoDB, [Unique Indexes and Duplicate Values](https://www.mongodb.com/docs/manual/core/index-unique/), “Unique Constraint Across Separate Documents”. Repeated keys generated inside one document can collapse into a single index entry. Uniqueness between documents alone leaves array membership unchecked.
* **[Ranges]** PostgreSQL Global Development Group, [PostgreSQL 18, Range Types](https://www.postgresql.org/docs/18/rangetypes.html), §§8.17.3 and 8.17.10, bounds and room reservation example. A range can release its upper endpoint. Combining scalar equality with interval overlap scopes exclusion to the room. The example alone does not determine cancellation semantics.
* **[DDL]** PostgreSQL Global Development Group, [PostgreSQL 18, CREATE TABLE](https://www.postgresql.org/docs/18/sql-createtable.html), `EXCLUDE` parameter and predicate paragraph. The predicate limits participating rows through a partial index. The active-only rule is our assumption, unsuitable if pending holds also consume capacity.

### SQLite contracts and diagnostics

The following sources are from the **SQLite project**. The instrumented local build is identified above. The online documentation describes interfaces and examples, without guaranteeing that build's chosen plan.

* **[Select]** [SELECT](https://sqlite.org/lang_select.html), §2.1, join processing under `FROM`, especially the unmatched left-row rule. A right match produces a pair for every matching row, and an unmatched left row survives with nulls. This preserves inventory but does not restore reservation grain after a one-to-many match.
* **[Aggregates]** [Built-in Aggregate Functions](https://sqlite.org/lang_aggfunc.html), updated 13 November 2025, `DISTINCT`, `count(X)`, `count(*)` and `sum(X)` entries. Counting the optional key skips nulls, whereas counting rows includes placeholders. Sums over no non-null values yield null. Distinct values need not correspond to distinct reservations.
* **[Optimizer]** [The SQLite Query Optimizer Overview](https://sqlite.org/optoverview.html), §§2–2.1, compound index prefix and inequality examples. Equalities can lead to a bounded range on the next column. A range on a leading column ordinarily limits the usefulness of subsequent columns as search bounds. This is a rule with exceptions, so the actual plan matters.
* **[Control]** [The INDEXED BY Clause](https://sqlite.org/lang_indexedby.html), opening description and `NOT INDEXED` exception for rowid. Suppressing secondary indexes isolates the scan here because there is no ID predicate. Other queries might still use rowid.
* **[Profile]** [Profiling SQL Queries](https://sqlite.org/profile.html), §4 “Planner Estimates”, status discussion dated 4 February 2026. The shell reports estimated and actual loop and row counts. In the project's Join Order Benchmark 15c example an unexpectedly selective character-name join made a forced earlier join much faster. That example motivates checking estimates and alternate plans. Its speedup is unrelated to the reservation timings.
* **[Scan]** [Prepared Statement Scan Status Opcodes](https://sqlite.org/c3ref/c_scanstat_est.html), `NLOOP`, `NVISIT` and `EST`. The visit counter spans iterations and the estimate describes expected output per iteration. A scan that filters most entries can examine far more than it emits.
* **[Cache]** [Status Parameters for database connections](https://sqlite.org/c3ref/c_dbstatus_options.html), `SQLITE_DBSTATUS_CACHE_HIT` and `CACHE_MISS`. The pager reports cache events. It does not enumerate unique page identities or storage service times.
* **[Steps]** [Status Parameters for prepared statements](https://sqlite.org/c3ref/c_stmtstatus_counter.html), `SQLITE_STMTSTATUS_VM_STEP`. Within its documented integer range this counts executed VM operations. One operation need not consume a fixed amount of time.
* **[Shell]** [Command Line Shell For SQLite](https://sqlite.org/cli.html), §2 dot-command list for `.scanstats`, `.stats` and `.timer`. The shell exposes separate profiling, statement statistics and timing controls. Optional instrumentation depends on the build.
* **[Pages]** [The DBSTAT Virtual Table](https://sqlite.org/dbstat.html), updated 9 October 2026, schema and aggregate-mode column table. Normal rows describe individual B-tree pages with a page number, owner and size. Summed allocated size includes unused space and does not report query traffic.
* **[Images]** [The SQLITE_DBPAGE Virtual Table](https://sqlite.org/dbpage.html), updated 22 October 2024, §§1–2.1. The pager exposes raw transactional page images, selectable by database schema. Reading them before rollback permits a net byte comparison. The observations cannot count repeated changes to a page or predict physical writes.
* **[Format]** [Database File Format](https://sqlite.org/fileformat2.html#reserved_bytes_per_page), §1.3.4. The byte at offset 20 specifies reserved space per page. This identifies the layout difference without establishing why either build chose it.
* **[Cover]** [Query Planning](https://sqlite.org/queryplanner.html#covidx), §1.7. An index carrying the output columns can answer the query without table lookups. Its read and write costs depend on the workload.
* **[Settings]** [PRAGMA statements](https://sqlite.org/pragma.html), `synchronous`, `fullfsync` and `wal_autocheckpoint`. FULL in WAL mode requests a transaction sync. The macOS flag selects the stronger sync method where supported. Disabling automatic checkpoints defers work beyond this trial.
