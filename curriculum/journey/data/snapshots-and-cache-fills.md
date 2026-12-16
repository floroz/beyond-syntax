# Snapshots and cache invalidation

At 09:00 a yellow raincoat costs £80. At 09:02 you cut the price to £60. The shop's admin tool says *Saved*. You open the product page from the tool.

**Yellow raincoat · £80**

By the time a colleague looks, the price is £60 everywhere. You want to catch the next failure. What should the service record?

## Start with the price that came back

The shop numbers changes to each product in order. The £80 price was revision 41. Your edit became revision 42. Anyone opening the page from your saved edit should see at least 42. A later correction is fine.

The shop keeps frequently requested prices in a **cache**, a place to reuse answers without looking them up again. When a price is missing from the cache, that's a **miss**. The service fetches the price from a database, then saves the reply in the cache. After a price change it sends a message to clear the old entry. That's **invalidation**.

An engineer suggests waiting for the cache to confirm it has cleared the entry before showing *Saved*. **Will that guarantee the sale price on your next visit?** Try the new rule against these events. The cache starts empty. There's no further edit.

| Time | What happens |
|---|---|
| 09:01:58 | A shopper misses the cache. The database reads £80 at revision 41. |
| 09:01:59 | The reply stalls on its way back to the service. |
| 09:02:00 | The database commits £60 at revision 42. The cache confirms it has cleared the entry. You see *Saved*. |
| 09:02:01 | The shopper's reply arrives. The service saves it in the empty cache. |

Compare two visits at 09:02:02. One uses the cache. The other goes straight to the database for a fresh read.

The cache serves £80 while the database returns £60. At the instant the message arrived there was nothing to clear. The cache forgot it had ever heard about 42. For this failure you'd want the returned revision, whether the page used a cached answer and the order of the original lookup, invalidation and insertion.

## Check again before saving?

A colleague proposes asking the database whether 41 is still current just before putting it in the cache. Try pausing that code for one second. Where would you pause it to get the same wrong answer?

Pause it **after** it gets a yes. Save 42 and clear the entry. Resume the code and it still puts 41 back.

Instead, when the message for 42 arrives, have the cache remember 42 as the lowest acceptable revision and remove anything older in one operation. A late message for 41 must leave that minimum alone. Every incoming reply must equal or beat both the remembered minimum and the current entry. Make that comparison and insertion indivisible so an invalidation can't slip between them.

Even when the cache makes room by evicting the raincoat, it needs to keep the minimum until every older reply is harmless. If a reply could arrive arbitrarily late, that can mean keeping the minimum indefinitely. And there's still a gap between the price change and the arrival of its message.

For a handful of editors I'd bypass the cache after a save and read a fresh price from the database that accepted it. If that becomes expensive, carry 42 from the save outside the disposable cache. Check the revision on every route back to the editor. If a reply is older or unversioned, wait for a suitable copy or try a fresh authoritative read within the page's time budget. If neither works, tell the editor the updated price couldn't be verified.

## What if the page missed the cache?

The same £80 can come straight from a database. Capture **which database answered and when it took its view of the data**. These two alternatives call for different fixes.

**An older view on the main database.** Queries grouped into one transaction can share a **snapshot**, a fixed view of the data. In PostgreSQL's Repeatable Read mode, suppose the first query in a transaction looked up the price at 09:01. That query established its snapshot. A different transaction published the sale at 09:02. The first transaction can still read £80 on the very machine that accepted £60. Compare it with a new transaction there, bypassing caches for both. Knowing only when the old transaction began leaves open when it first took its snapshot.

**A second database catching up.** The shop can send reads to a standby, a copy of the main database. The standby receives a log of changes in order. It may have the price change on disk and still be busy applying earlier changes. Record the last change that particular standby had applied when the query took its snapshot. Compare its position with the price change in the same log. Once the copy has applied the change, take a fresh snapshot there.

A successful reproduction shows how the old price *could* have appeared. If nobody recorded the original read, seeing £60 everywhere later won't tell you which path failed.

## When keeping an older view helps

The merchandising report counts products by price band. In a one-product test it counts items over £70 just before the cut and items at or below £70 just after. **How many raincoats appear in the total if both queries use the latest price?**

Two. The coat qualified once at £80 and once at £60. One query over both bands, or two queries sharing one fixed snapshot, counts it once.

The report may trail by a minute. A snapshot current through 09:01:20 is 40 seconds old when the report finishes at 09:02:00. **Can you serve it from cache at 09:02:25?** The report has spent just 25 seconds in the cache, but its view of the data is **65 seconds** old. It's already over the limit.

And if checkout must honor every price change completed before the price check begins, your minimum of 42 is too weak. Someone could already have cut the price again at 43. Use the current authoritative price for that check, even if it means waiting or pausing checkout.

---

*Sources.* The shop and timings are invented. [PostgreSQL snapshots and standby reads, and Meta's cache example](../../../research/investigations/comparison/replica.md#evidence-checked-after-the-independent-returns) support the mechanisms. The [delayed reply and proposed repair](../../../research/review/placement.md#0508--three-histories-and-a-failed-remedy) are worked examples.

[Data Systems](README.md) · [Full sequence · Partition keys and sharding →](partition-keys-and-sharding.md) · [Route map](../month.md#week-2--storing-and-querying-data) · [Short route · Tail latency and throughput →](../performance/tail-latency-and-throughput.md)
