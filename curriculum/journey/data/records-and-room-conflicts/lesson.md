# Tables, keys and constraints

“Put the bread offer in the window this morning. Leave the afternoon one alone.”

The baker can point to the offer on the screen above the bread counter. Your *Move* button has to pick it out of a list.

Here's the full list of promotions approved for Monday. The database keeps it in a **table** called `promotion`. Each horizontal **row** describes one showing of an offer. Each **column** records the same kind of fact for every showing.

| id | offer | screen | starts | ends |
|---|---|---|---|---|
| 17 | Two loaves for £3 | Bread | 10:00 | 11:00 |
| 18 | Half-price rolls | Bread | 12:00 | 13:00 |
| 24 | Two loaves for £3 | Window | 16:00 | 17:00 |

**Would you send the words on the sign or the number 17?** Try both on copies of Monday's list. Circle every matching row, then underline just the rows whose screen actually changes. Now use the same search to cut the morning price to £2. Which signs will the baker have to honor?

<details>
<summary>Interactive experience · Move the morning offer into the window</summary>

Draw a strip of Monday's hours for each screen beside the three rows. Selecting a showing links its row and its block of time. Choose the offer text or the ID as the only search condition. Preview the matched IDs, then apply the move to Window, keeping the hours fixed. Show both the rows matched and the rows whose screen actually changed. Undo and compare the other choice.

Keep the two schedules visible even when the final pictures look identical. Apply the £2 edit with each search and compare the two afternoon signs. The browser edits local copies of the three rows.

</details>

Searching for *Two loaves for £3* finds 17 and 24. Moving both to Window looks fine because 24 was there already. Change the price with that search and the baker is selling two loaves for £2 again at 16:00.

I'd send `17`. The **primary key** is the column, or combination of columns, that uniquely identifies each row. Here the database requires an ID on every row and refuses a repeat. We keep that ID even when a showing moves.

To check the move, ask the database what's left on Bread. Here's that **query** in SQL, a language for working with tables.

```sql
SELECT id, offer
FROM promotion
WHERE screen = 'Bread'
```

Read it from the middle. Start with `promotion`. Keep the rows where the screen is Bread. Return just the ID and offer from each. Before the move you get 17 and 18. Afterward you get only 18, *Half-price rolls*.

## What should the database refuse?

Start again with 17 on Bread. Each screen fills with a single offer at a time and can switch instantly. A submission can wait for review without taking the screen.

| New ID | Screen | Starts | Ends |
|---|---|---|---|
| 25 | Bread | 10:45 | 11:15 |
| 26 | Bread | 11:00 | 11:15 |
| 27 | Window | 10:15 | 10:30 |
| 28 | Bread | 10:15 | 10:30 |

**Mark each submission separately against the original schedule. Which would you approve? Find a rule that agrees with all four decisions, then give each screen 15 minutes to reset after every showing.**

<details>
<summary>Interactive experience · Find a free slot on Monday's screens</summary>

Lay one proposed block over its screen's schedule. Let the reader record a decision for each ID, then test a unique start per screen, one showing per screen per day or a ban on overlapping times on the same screen. Compare the decisions side by side. For each disagreement, show the minutes the rule would allow the offers to share or the free slot it would refuse. Flag any existing rows that already break the chosen rule.

Switch to the overlap check. Extend each approved and proposed block with a labeled reset period of zero or 15 minutes. Keep the advertised end fixed. Step the start of 26 forward from 11:00 in five-minute increments, preserving its length. Find the first fit at or after 11:00 against Monday's three approvals. Each trial leaves that local list intact.

</details>

A unique start admits all four. But 25 takes the last 15 minutes of 17 and 28 sits entirely inside it. Only 26 and 27 fit. One showing per screen per day rejects all four and even rules out the original pair on Bread.

Here's a way to get the boundary right. First require a start strictly before the end for each showing. Two showings on the same screen can coexist if either finishes by the time the other starts. When **neither** finishes in time, you have a collision.

```text
same screen
and existing.start < proposed.end
and proposed.start < existing.end
```

For 26 the last comparison asks whether 11:00 is *before* 11:00. It isn't. If the screen needs 15 minutes to reset after each showing, include that time in every occupied span. Now 26 fails and the earliest next start is 11:15.

## What happens when two people save?

The shop publishes a whole day's playlist at once. Keeping an editable list inside each screen's record would make that easy. How much of the list would you have to protect when someone edits just one showing?

You and a colleague both open Monday's original Bread playlist at version 6. You move 17 to Window and save both lists. Your colleague extends 18 by ten minutes and saves the entire Bread list they opened earlier.

**Write out both playlists after each save. Where does 17 appear? Try refusing any save based on an outdated list. Whose work has to be repeated?**

<details>
<summary>Interactive experience · Publish two edits from the same playlist</summary>

Show the two editors' private copies above the published playlists. Step through the move, then the extension to 13:10. After each save, trace every published copy of ID 17 back to the editor who supplied it.

Replay locally with a version check. Compare all affected versions and replace the lists together in one step, advancing each changed version. On refusal, keep the draft beside the published list so the reader can reload and reapply just the intended edit. Finally restore Monday's original lists and try moving 17 to Window at 16:00 with overlap protection on. Show both playlists after the attempt.

</details>

After your move, Bread has 18 and Window has 17 and 24. Your colleague's copy still contained 17. Replacing Bread from that copy puts 17 on both screens. Neither screen has a time collision.

With version checks, your move advances Bread to 7. Your colleague tries to replace version 6. They have to reload, reapply the extension and check for collisions again, even though they only wanted to change 18.

The database must check the versions and replace the lists in one operation. Otherwise another save can slip between the check and the replacement. Looking up 17 alone also takes a search across lists unless you maintain a directory.

I'd keep one row per showing here. Moving 17 changes its screen. Editing 18 touches a separate row. A version on each row can catch two people editing the same showing. Keep submissions and their history separately, with each approved row referring to its submission. Record a cancellation and remove the approved row in one operation. If a move fails, the original showing stays put.

Separate rows still leave a race. Two people can both check an empty screen before either saves. An automatic import could skip the button's checks altogether. Give the database a **constraint**, a rule it enforces on every change. An attempt to move 17 into 24's slot at 16:00 must leave 17 at its old time. Only tell the shop a showing is approved once the database has committed the change, making it final.

## Optional · Putting the rule into PostgreSQL

Use a permanent screen ID and store full dates and times on a common clock. A start date alone can hide a collision between a late-night promotion and one starting just after midnight. Require a real screen and two finite endpoints with the start strictly before the end. Include the start and release the end, written `[start, end)`.

On a table containing only approved showings, the core of a PostgreSQL exclusion constraint can look like this with the appropriate operator support.

```sql
EXCLUDE USING gist (screen_id WITH =, during WITH &&)
```

Here `during` holds the time span. The database rejects two rows when their screens are equal and their spans overlap. It maintains an extra lookup structure to check this rule. A competing save may have to wait for the other to finish or be undone.

When checking an edit yourself, compare with every *other* approved showing. Otherwise shortening 17 would collide with its old self. Test moving 17 to Window at 16:00, where 24 should block it. Then cancel 24, retry the move and try to reinstate 24. That last change should fail too.

---

*Sources.* The bakery is fictional. The PostgreSQL rule is a design sketch. [Schedule designs and PostgreSQL assumptions](../../../../research/extensions/data.md#schedule-ownership) and [boundary checks](../../../../research/review/effects.md#conflicting-claims) use a different calendar example. [Stripe's experience](../../../../research/investigations/migration.md#stripe-moving-active-subscriptions-out-of-customer-records) illustrates the cost of rewriting a larger record for a small edit.

[Data Systems](../README.md) · [Route map](../../month.md#week-2--storing-and-querying-data) · [Full sequence and short route · Transactions and isolation →](../transactions-and-isolation/lesson.md)
