# Tables, keys and constraints

The screen above the bread counter says *Two loaves for £3*. The baker wants to move this morning's showing to the window screen. What should the *Move* button send to the database so it changes just that showing?

Here's the full list of promotions approved for Monday. The database keeps it in a **table** called `promotion`. Each horizontal **row** describes one showing of an offer. Each **column** records the same kind of fact for every showing.

| id | offer | screen | starts | ends |
|---|---|---|---|---|
| 17 | Two loaves for £3 | Bread | 10:00 | 11:00 |
| 18 | Half-price rolls | Bread | 12:00 | 13:00 |
| 24 | Two loaves for £3 | Window | 16:00 | 17:00 |

A **query** is a question you ask the database. Here's one in SQL, a language for working with tables. What will come back?

```sql
SELECT id, offer
FROM promotion
WHERE screen = 'Bread'
```

Read it from the middle. Start with `promotion`. Keep the rows where the screen is Bread. Return just the ID and offer from each. You get two results, 17 with *Two loaves for £3* and 18 with *Half-price rolls*.

Try finding the showing to move by its offer text. You'd get 24 as well as 17. That's why the button sends `17`. The **primary key** is the column, or combination of columns, that uniquely identifies each row. Here the database requires an ID on every row and refuses a repeat. We keep that ID even when a showing moves.

## What should the database refuse?

Leave 17 on Bread for now. Another promotion arrives for approval. The screen fills with a single offer at a time and can switch instantly. A submission can wait for review without taking the screen.

**Which of these could you approve?** Try each separately against Monday's table. Would requiring a unique combination of screen and start time make the same decisions you did?

| New ID | Screen | Starts | Ends |
|---|---|---|---|
| 25 | Bread | 10:45 | 11:15 |
| 26 | Bread | 11:00 | 11:15 |
| 27 | Window | 10:15 | 10:30 |
| 28 | Bread | 10:15 | 10:30 |

All four have fresh IDs and fresh screen–start pairs. Yet 25 takes the last 15 minutes of the bread offer and 28 sits entirely inside it. Only 26 and 27 fit. A rule allowing just one promotion per screen per day would reject both of those too.

Here's a way to get the boundary right. First require a start strictly before the end for each showing. Two showings on the same screen can coexist if either finishes by the time the other starts. When **neither** finishes in time, you have a collision.

```text
same screen
and existing.start < proposed.end
and proposed.start < existing.end
```

For 26 the last comparison asks whether 11:00 is *before* 11:00. It isn't. If the screen needs 15 minutes to reset after each showing, include that time in every occupied span. Now 26 fails and the earliest next start is 11:15.

## What happens when two people save?

Imagine keeping an editable list inside each screen's record instead. That's convenient when a shop loads or publishes the whole list in one go.

You and a colleague both open Bread. You move 17 to Window and save both lists. Your colleague extends 18 by ten minutes and saves the entire Bread list they opened earlier. **Where will 17 appear if each save simply replaces the stored list?**

On both screens. Your colleague's copy still contained 17.

To keep the lists, give each a version number and advance it on every edit. Say you both opened version 6 of Bread. You check for collisions, then replace Bread and Window together if both versions still match. Your colleague tries to replace Bread version 6, but it's already at 7. They have to reload, reapply the extension and check for collisions again, even though they only wanted to change 18.

The database must check the versions and replace the lists in one operation. Otherwise another save can slip between the check and the replacement. Looking up 17 alone also takes a search across lists unless you maintain a directory.

I'd keep one row per showing here. Moving 17 changes its screen. Editing 18 touches a separate row. A version on each row can catch two people editing the same showing. Keep submissions and their history separately, with each approved row referring to its submission. Record a cancellation and remove the approved row in one operation. If a move fails, the original showing stays put.

Separate rows still leave a race. Two people can both check an empty screen before either saves. Give the database a **constraint**, a rule it enforces on changes, so even an automatic import has to pass the overlap test. Only tell the shop a showing is approved once the database has committed the change, making it final.

## Optional · Putting the rule into PostgreSQL

Use a permanent screen ID and store full dates and times on a common clock. A start date alone can hide a collision between a late-night promotion and one starting just after midnight. Require a real screen and two finite endpoints with the start strictly before the end. Include the start and release the end, written `[start, end)`.

On a table containing only approved showings, the core of a PostgreSQL exclusion constraint can look like this with the appropriate operator support.

```sql
EXCLUDE USING gist (screen_id WITH =, during WITH &&)
```

Here `during` holds the time span. The database rejects two rows when their screens are equal and their spans overlap. It maintains an extra lookup structure to check this rule. A competing save may have to wait for the other to finish or be undone.

When checking an edit yourself, compare with every *other* approved showing. Otherwise shortening 17 would collide with its old self. Test moving 17 to Window at 16:00, where 24 should block it. Then cancel 24, retry the move and try to reinstate 24. That last change should fail too.

---

*Sources.* The bakery is fictional. The PostgreSQL rule is a design sketch. [Schedule designs and PostgreSQL assumptions](../../../research/extensions/data.md#schedule-ownership) and [boundary checks](../../../research/review/effects.md#conflicting-claims) use a different calendar example. [Stripe's experience](../../../research/investigations/migration.md#stripe-moving-active-subscriptions-out-of-customer-records) illustrates the cost of rewriting a larger record for a small edit.

[Data Systems](README.md) · [Route map](../month.md#week-2--storing-and-querying-data) · [Full sequence and short route · Transactions and isolation →](transactions-and-isolation.md)
