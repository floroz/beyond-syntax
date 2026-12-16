# Two SQLite promises worth testing separately

The lead made both observations locally on 15 December 2026 using CPython 3.9.6 with SQLite 3.54.0 on Darwin arm64. These are small, deterministic examples. They establish possible results on this build. They measure neither production frequency nor throughput. The examples below are ours. Each Python block runs independently.

## Which rows get to compete?

The SQLite authors, [The WITH Clause](https://www.sqlite.org/lang_with.html), §3, queue algorithm and rules for UNION, LIMIT and ORDER BY, and §3.3, graph example beginning with the checkin table. Read those passages in the live HTML on 15 December 2026. Within the recursive term, sorting controls queue extraction. UNION remembers distinct rows, even ones already extracted. The cap counts admissions into the recursive table, including the initial row. Sorting the final result cannot recover a row never admitted. The Fossil-like example makes a crucial assumption immediately before stating the query.

> And we assume that the mtime of every child checkin is no less than the mtime of all its parents.

Suppose the contract is to return the two highest ranked reachable revisions **including the starting revision**, with larger numeric identifier winning equal dates. Revision 4 has parents 3 and 2. Revision 2 has parent 5. The same SQL orders the pending work and the answer by decreasing date and then identifier. No assumption about output order is necessary. A negative recursive limit here allows the complete walk.

```python
import sqlite3

db = sqlite3.connect(":memory:")
query = """
WITH RECURSIVE
  rev(id, stamp) AS (VALUES (4,100), (3,90), (2,?1), (5,?2)),
  edge(child, parent) AS (VALUES (4,3), (4,2), (2,5)),
  seen(id, stamp) AS (
    SELECT * FROM rev WHERE id=4
    UNION
    SELECT r.id, r.stamp FROM seen s JOIN edge e ON s.id=e.child
      JOIN rev r ON r.id=e.parent
    ORDER BY 2 DESC, 1 DESC LIMIT ?3
  )
SELECT id FROM seen ORDER BY stamp DESC, id DESC LIMIT 2
"""
for dates in [(80,70), (80,95), (90,90)]:
    for cap in [2,-1]:
        print(dates, cap, [i for i, in db.execute(query, (*dates, cap))])
db.close()
```

| Dates for 2 and 5 | Capped walk | Full walk | What the difference isolates |
|---|---|---|---|
| 80, 70 | 4, 3 | 4, 3 | Decreasing dates suffice on this graph. |
| 80, 95 | 4, 3 | 4, 5 | A date inversion hides a better parent. |
| 90, 90 | 4, 3 | 4, 5 | Dates satisfy the documented assumption. Numeric identifiers need not do so. |

The last row tests a **stronger** contract than the documentation. Either tied revision would satisfy a request allowing arbitrary ties. Even a total order on the queue cannot bound a field hidden behind a worse tie. Completing the whole boundary date would suffice here under the stated date assumption. If the starting revision is excluded, stripping it after applying the two-row cap can return too few revisions. Changing the seed to the parents avoids that ambiguity.

## Who must leave before the next writer can reuse the log?

The SQLite authors, [Write-Ahead Logging](https://sqlite.org/wal.html), §§2.1–2.2, live HTML last updated 25 August 2026, and [Checkpoint a database](https://sqlite.org/c3ref/wal_checkpoint_v2.html), mode descriptions and lock / busy-handler paragraphs following the output arguments. Read those sections on 15 December 2026. Each reader holds a view ending at a particular point in the log. Copying a newer page into the database could invalidate that view. Even when all frames have been copied, a reader can still be using the log. FULL seeks to copy the frames, RESTART also waits for readers to release that dependence. Neither mode simply closes admission to new readers. A competing checkpointer can cause a busy return without calling the handler. A declined wait for a reader or writer can leave partial progress.

The first excerpt explains the hazard and the second qualifies the successful RESTART promise.

> The checkpoint has to stop at that point because otherwise it might overwrite part of the database file that the reader is actively using.

> This ensures that the next writer will restart the log file from the beginning.

The following run holds two successive, overlapping snapshots. All steps are serialized in one process. A zero busy timeout keeps a blocked attempt observable. The tuples report a busy indicator, number of log frames and number copied back. We reset the new temporary database before starting.

```python
from tempfile import TemporaryDirectory
import sqlite3

with TemporaryDirectory() as d:
    w, a, b = [sqlite3.connect(d + "/sample.db", timeout=0, isolation_level=None)
               for _ in range(3)]
    assert w.execute("PRAGMA journal_mode=WAL").fetchone() == ("wal",)
    w.execute("PRAGMA wal_autocheckpoint=0")
    w.execute("CREATE TABLE counter(n)")
    w.execute("INSERT INTO counter VALUES(0)")
    w.execute("PRAGMA wal_checkpoint(TRUNCATE)").fetchone()
    for reader in [a, b]:
        w.execute("UPDATE counter SET n=n+1")
        reader.execute("BEGIN")
        print(reader.execute("SELECT n FROM counter").fetchone())
    for reader in [a, b, None]:
        print(w.execute("PRAGMA wal_checkpoint(RESTART)").fetchone())
        if reader:
            reader.execute("COMMIT")
    for conn in [w, a, b]:
        conn.close()
```

Readers A and B saw 1 and 2. With both open, the result was `(1, 2, 1)`. With only B open it was `(1, 2, 2)`. Once B ended, it was `(0, 2, 2)`. Equal counts on the second attempt did **not** establish permission to restart. The third result establishes successful completion of RESTART, which does not promise a smaller file. This sequence proves neither starvation nor a maximum wait. A service that must force a quiet interval has to cover every relevant source of new transactions, bound existing holders and leave time for the maintenance itself.

The SQLite authors, [PRAGMA Statements](https://www.sqlite.org/pragma.html#pragma_wal_checkpoint), updated 4 December 2026, read 15 December 2026, entries for wal_autocheckpoint and wal_checkpoint, especially the last two paragraphs. Zero disables automatic attempts on the writing connection. The status column distinguishes successful completion from a busy return. The other columns describe frames written and checkpointed, with a special negative result when there is no log. Interpreting a checkpoint result requires knowing its mode as well as those counts.

## Reuse and scope

The SQLite authors’ [SQLite Copyright](https://sqlite.org/copyright.html), live HTML accessed 15 December 2026, “SQLite Is Public Domain” and discussion of warranty of title. The authors dedicate SQLite documentation and code to the public domain and describe limits in jurisdictions where dedication may be unrecognized. The three block quotes are unchanged sentences, in order from The WITH Clause, Write-Ahead Logging and Checkpoint a database. The test data, SQL adaptation, Python and interpretation are original to this investigation. The cited documentation is a live reference, separate from the local library under test.
