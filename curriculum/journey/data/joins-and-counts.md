# Joins, grouping and counts

A record label adds songwriting credits to its catalog. The first release you check is a seven-inch single with two three-minute tracks. The catalog says the single lasts nine minutes.

You play it. Six minutes.

The label keeps three lists. One names every release, including ones still in preparation. Another lists tracks, each with a unique ID. The third gives each songwriter one credit per track they helped write. Here's what you find when you read the lists side by side.

| Release | Track ID | Title | Seconds | Published? | Credited writer IDs |
|---|---|---|---:|---|---|
| Ink | 31 | Blue Room | 180 | Yes | Lei, Kit |
| Ink | 32 | Sketch | 180 | Yes | None yet |
| Tin | 47 | Drifter | 240 | Yes | Lei |
| Fog | 53 | Low Sun | 150 | No | None yet |

The catalog needs one line per release showing the number of published tracks, their combined running time and the number of writing credits on those tracks. Keep Fog in the catalog even if there's nothing to play. **Write the three lines you'd expect, including all three numbers for each release.** Keep them handy to check the fixes.

## How long is a row?

A **join** pairs records from two lists. Here each published track pairs with every credit that has its track ID. A **left join** also keeps a track with no matching credit, leaving a blank on the right. For Ink that produces these rows.

| Track ID | Seconds | Writer |
|---|---:|---|
| 31 | 180 | Lei |
| 31 | 180 | Kit |
| 32 | 180 | — |

There's the extra three minutes. The first track's length traveled with each credit. Counting track IDs would also give three tracks.

A colleague tries two fixes.

1. Drop rows with no writer. Count the remaining track IDs and add up the seconds.
2. Keep every row. Count each different track ID once and add each different **duration** once.

**Which change gives the right track count and running time for Ink? What happens if a third writer gets a credit on Blue Room?**

The first fix gives two tracks and 360 seconds. Look at the IDs. Both are 31. This kind of match, an **inner join**, lost Sketch entirely. Add a third writer and the single grows back to nine minutes.

The second gives two tracks and only 180 seconds. Both recordings happen to last exactly three minutes. Removing duplicate numbers throws away a genuine contribution.

## Count the credits while you still know the track

For a printed list of writers, you want a row for each credit. For the catalog, you want each track to bring its duration to the sum exactly once. **Group** the credits first, putting all credits with the same track ID together and counting them. Now 31 brings a single number, 2.

Start with every release. Match its published tracks, then attach those grouped counts. Here are all the rows before the final addition.

| Release | Track ID | Seconds | Credit count |
|---|---|---:|---:|
| Ink | 31 | 180 | 2 |
| Ink | 32 | 180 | — |
| Tin | 47 | 240 | 1 |
| Fog | — | — | — |

Each dash is a missing value, called `NULL` in SQL. Fog has one row here because we kept every release. It has zero published track IDs. That difference matters when you count.

| Release | Published tracks | Seconds | Credits |
|---|---:|---:|---:|
| Fog | 0 | 0 | 0 |
| Ink | 2 | 360 | 2 |
| Tin | 1 | 240 | 1 |

Check that each expected release appears exactly once, then compare every column.

Now the label wants to invite every credited writer to a launch. **Can you get the guest count from those three lines?** Adding the credits gives three, but Lei appears on both Ink and Tin. You need two invitations. Count distinct writer IDs across the whole selection before you lose them in the totals.

## Optional · Read the query in pieces

SQL lets you give the grouped list a temporary name with `WITH`. Read the first four lines as “make a list called `credit_counts` with one count per track.” The rest describes the two matches above. A dot tells you which table a value comes from. The final `GROUP BY` puts all the rows for one release together for the sums.

```sql
WITH credit_counts AS (
  SELECT track_id, COUNT(*) AS n
  FROM credit GROUP BY track_id
)
SELECT album.id,
       COUNT(track.id) AS tracks,
       COALESCE(SUM(track.seconds), 0) AS seconds,
       COALESCE(SUM(credit_counts.n), 0) AS credits
FROM album
LEFT JOIN track
  ON track.album_id = album.id AND track.published = 1
LEFT JOIN credit_counts ON credit_counts.track_id = track.id
GROUP BY album.id
ORDER BY album.id
```

The release IDs in `album.id` are Ink, Tin and Fog. The catalog uses 1 for published. Putting that condition in the match lets Fog survive. Moving it to a final `WHERE` filter removes Fog. `COUNT(track.id)` skips missing IDs, while `COUNT(*)` would count Fog's placeholder. When a sum has no values, `COALESCE` supplies zero.

Require valid IDs and a unique track–writer pair for each credit. Grouping would happily count a duplicate entry twice. And grouping the entire credit list takes work. If the page only displays one release, try counting credits just for its tracks. If the page drops credits, remove that match altogether.

## Optional · The label wants a sampler

Ink plays its two tracks back to back with no gap. A preview starts 135 seconds into the single and stops at 195. How much of each recording can the label include in the preview?

Blue Room contributes 180 − 135 = 45 seconds and Sketch contributes 195 − 180 = 15. Add up the three rows from the original left join and the preview would appear to last 45 + 45 + 15 = 105 seconds.

Do the calculation once per track. For each track that starts before 195 and ends after 135, take the earlier of its end and 195, then subtract the later of its start and 135. A track starting exactly at 195 contributes nothing. If the tracks crossfade, even a correct sum of their contributions can exceed the length of the preview.

---

*Sources.* The catalog and timings are invented. The [worked SQLite comparison](../../../research/extensions/data.md#occupancy-totals) tests the joins and time boundaries on a different set of records. [Checks for missing and repeated rows](../../../research/knowledge/evidence.md#what-a-passing-comparison-missed) explain how an apparently correct total can hide mistakes.

[Data Systems](README.md) · [Route map](../month.md#week-2--storing-and-querying-data) · [Full sequence and short route · Indexes and query plans →](indexes-and-query-plans.md)
