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

The catalog needs one line per release showing the number of published tracks, their combined running time and the number of writing credits on those tracks. Keep Fog in the catalog even if there's nothing to play.

**Mark the published track IDs that belong on each release. Write the three numbers you'd expect beside each list. Keep the IDs handy, even when the numbers agree.**

## How long is a row?

A **join** pairs records from two lists. Here each published track pairs with every credit that has its track ID. A **left join** also keeps a track with no matching credit, leaving a blank on the right.

**Rebuild Ink's running time from those pairs. Write the track ID beside every length you add. Try dropping the blanks, then try counting each different duration once. Which fix would you trust if a third writer claimed a credit on Blue Room?**

<details>
<summary>Interactive experience · Rebuild the single from catalog rows</summary>

Keep the six-minute playback strip above the three catalog lists. First let the reader mark the published IDs for each release and enter expected totals. Then unfold Ink's track cards into track–writer pairs. Lay one segment per resulting row under the playback strip. Label each segment with its source ID, duration and writer or blank. Selecting a segment locates the recording on the original strip.

Switch between keeping blanks, dropping them and counting distinct IDs and distinct durations separately. On each switch, show which contributions survive in each total. Add a third writer to 31 without touching the audio. Recompute the strips and counts from the local catalog, with undo for the new credit.

</details>

With blanks kept, you get three rows.

| Track ID | Seconds | Writer |
|---|---:|---|
| 31 | 180 | Lei |
| 31 | 180 | Kit |
| 32 | 180 | — |

There's the extra three minutes. The first track's length traveled with each credit. Counting track IDs would also give three tracks.

Drop the blank and you get two tracks and 360 seconds. You could ship that fix on the strength of the playback test. Now read your list of IDs aloud. **31, 31.** This kind of match, an **inner join**, lost Sketch entirely. Add a third writer and the single grows back to nine minutes.

Count distinct IDs and you get two tracks. Add distinct durations and you get only 180 seconds. Both recordings happen to last exactly three minutes. Removing duplicate numbers throws away a genuine contribution.

## Can you keep Fog in the catalog?

For a printed list of writers, you want a row for each credit. For the catalog, you want each track to bring its duration to the sum exactly once. You can **group** records by a shared value and replace each group with a count. At what point do you know enough to do that?

**Return to the original credits. Choose which records to group and what to group them by.** Try building the catalog twice. Start with published tracks, then start with all releases and match only their published tracks. Where does Fog go each time? Keep one invitation per writer in mind as you decide which IDs to discard.

<details>
<summary>Interactive experience · Assemble the catalog and the guest list</summary>

Restore the four tracks and three credits. Start from releases or published tracks. Only when starting from releases, let the reader choose whether to check publication during the match or filter afterward. Attach individual credits or credit counts grouped by track. Keep unmatched rows with a blank for the missing partner.

Fold the rows by release. For the track total, count all rows or only present track IDs. For credits, count present writers or add the grouped counts. Expand any total to check the contributing IDs against the reader's list. Highlight the lines of the optional query that would change. For invitations, return to the original credits on published tracks and set aside one invitation per writer ID. Use only the local catalog.

</details>

Start with the credit list. Put Lei and Kit together under track 31 and write down 2. Under 47 write 1. There's no entry for 32, so keep its length when you come to the match.

Start with published tracks and there's no mention of Fog anywhere. No amount of grouping those rows will bring it back. Start with every release instead, keep it even if no published track matches and attach the grouped counts. Here are all the rows before the final addition.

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

Those three lines can't tell you how many invitations to print. Adding the credits gives three, but Lei appears on both Ink and Tin. You need two invitations, one for Lei and one for Kit. Count distinct writer IDs across the published tracks before you lose them in the totals.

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

*Sources.* The catalog and timings are invented. The [worked SQLite comparison](../../../../research/extensions/data.md#occupancy-totals) tests the joins and time boundaries on a different set of records. [Checks for missing and repeated rows](../../../../research/knowledge/evidence.md#what-a-passing-comparison-missed) explain how an apparently correct total can hide mistakes.

[Data Systems](../README.md) · [Route map](../../month.md#week-2--storing-and-querying-data) · [Full sequence and short route · Indexes and query plans →](../indexes-and-query-plans/lesson.md)
