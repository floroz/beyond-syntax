# Snapshots and cache invalidation

At 09:00 a yellow raincoat costs £80. At 09:02 you cut the price to £60. The shop's admin tool says *Saved*. You open the product page from the tool.

**Yellow raincoat · £80**

By the time a colleague looks, the price is £60 everywhere. You're adding a record of what happened to each page request. **Which facts would you want beside that £80 to explain where it came from?** Keep your list and test it against three ways the shop could have shown you the old price.

## Start with the price that came back

The shop numbers changes to each product in order. The £80 price was revision 41. Your edit became revision 42. Anyone opening the page from your saved edit should see at least 42. A later correction is fine.

The shop keeps frequently requested prices in a **cache**, a place to reuse answers without looking them up again. When a price is missing from the cache, that's a **miss**. The service fetches the price from a database, then saves the reply in the cache. After a price change it sends a message to clear the old entry. That's **invalidation**.

An engineer suggests waiting for the cache to confirm it has cleared the entry before showing *Saved*. A shopper already has a lookup in progress. The cache starts empty. There's no further edit.

| Time | What happens |
|---|---|
| 09:01:58 | A shopper misses the cache. The database reads £80 at revision 41. |
| 09:01:59 | The reply stalls on its way back to the service. |
| 09:02:00 | The database commits £60 at revision 42. The cache confirms it has cleared the entry. You see *Saved*. |
| 09:02:01 | The shopper's reply reaches the service. It normally saves any reply in the cache. |

**At 09:02:02, try two routes. What revision comes from the cache? What does a fresh read on the database that accepted your edit return?** Give the delayed reply its own column beside the database and cache. Now deliver it just before the clear. Which route changes its answer?

<details>
<summary>Interactive experience · Hold a price reply across the sale</summary>

Draw separate lanes for the database, replies in transit, the cache and the editor's page. Pause the shopper's reply with its price, revision and original read time attached. Step through the change, the clear and its acknowledgment. Release the reply, then open both reads at 09:02:02. Trace each price back to the event that supplied it.

Rewind and deliver the reply just before the clear instead. Show a miss as a fresh lookup. Let the reader choose which event details to retain, then inspect the two page histories with only those details visible. The browser replays the invented events for this one product, with no background requests.

</details>

With the delay, the cache serves £80 while the database returns £60. At the instant the message arrived there was nothing to clear. Deliver the reply early and the clear removes 41. The next page misses and fetches £60. For this failure you'd want the returned revision, whether the page used a cached answer and the order of the original lookup, invalidation and insertion.

## Check again before saving?

A colleague proposes asking the database whether 41 is still current just before putting it in the cache. **Where could you pause that code to get the same wrong answer? What should the cache remember after the product itself has been evicted to make room?**

<details>
<summary>Interactive experience · Empty the cache and send the old reply again</summary>

Split the proposed repair into a freshness question and a later insertion. Place the price change and clear before, between or after those steps. Skip insertion if the database says 41 is out of date. Inspect the cache after both steps and the clear, then open the editor's page.

Reset with an empty value slot and a separate minimum revision. Choose whether a clear forgets everything or raises that minimum, removing any older value at the same instant. For the latter policy, accept a fill in one step only if it meets both the minimum and any current entry. Step through message 42 and a fill of 42. Evict the value, choose whether to retain the minimum, then deliver message 41 and the old reply. Show the comparison each time, including why a message can only raise the minimum.

In a separate local trial, start with 41 in the cache and show *Saved* as soon as the database commits 42. Open the editor's page before message 42 arrives, deliver the message and open it again. Fetch a fresh price on a miss. Keep the saved revision visible beside what the cache knows.

</details>

Pause it **after** it gets a yes. Save 42 and clear the entry. Resume the code and it still puts 41 back.

Instead, when the message for 42 arrives, have the cache remember 42 as the lowest acceptable revision and remove anything older in one operation. A late message for 41 must leave that minimum alone. Every incoming reply must equal or beat both the remembered minimum and the current entry. Make that comparison and insertion indivisible so an invalidation can't slip between them.

Even when the cache makes room by evicting the raincoat, it needs to keep the minimum until every older reply is harmless. If a reply could arrive arbitrarily late, that can mean keeping the minimum indefinitely. If we show *Saved* at commit, the editor can still visit before the message arrives. Waiting for the acknowledgment closes that gap for the editor but makes the save depend on the cache.

For a handful of editors I'd bypass the cache after a save and read a fresh price from the database that accepted it. If that becomes expensive, carry 42 from the save outside the disposable cache. Check the revision on every route back to the editor. If a reply is older or unversioned, wait for a suitable copy or try a fresh authoritative read within the page's time budget. If neither works, tell the editor the updated price couldn't be verified.

## What if the page missed the cache?

The same £80 can come straight from a database. A **snapshot** fixes which changes a query sees. A **standby** is a second database that applies a log of changes sent by the main database. Each change becomes visible to new snapshots there once the standby applies it.

It's 09:03. Two pages just returned £80 without touching the cache. Here are their receipts.

| Database | What the read used |
|---|---|
| Main | A transaction still using the snapshot from its first query at 09:01 |
| Standby | A new snapshot. The standby has received 42 and applied through 41. |

**Retry both queries immediately. Keep the same transaction on the main database and take another new snapshot on the standby. If the standby hasn't advanced, which retry gets £60? What must change on each route?**

<details>
<summary>Interactive experience · Open the receipt for an old price</summary>

Begin with two identical pages. Bypass the cache for every read. Open the original read to reveal its database and snapshot time. On the main database, choose between repeating a query in the same fixed view and starting afresh. On the standby, mark the sale on the log and advance separate received and applied positions. Take a new snapshot on either side of the applied marker crossing the sale.

Compare each returned revision with the editor's minimum of 42. Hide the original receipts and repeat once both routes are current. Use independent local histories. The log shows event order, with no assumed replication speed.

</details>

Both retries still return £80.

**An older view on the main database.** In PostgreSQL's Repeatable Read mode the first price query at 09:01 established the transaction's snapshot. A different transaction published the sale at 09:02. Start a new transaction on the main database and take a fresh snapshot after the sale. Knowing only when the old transaction began leaves open when it first took its snapshot.

**A second database catching up.** Record the last change that particular standby had applied when the query took its snapshot. Compare its position with the price change in the same log. Receiving the sale puts it on the standby's to-do list. Once the copy has applied the change, take a fresh snapshot there.

A successful reproduction shows how the old price *could* have appeared. If nobody recorded the original read, seeing £60 everywhere later won't tell you which path failed.

## When keeping an older view helps

The merchandising report counts products by price band. In a one-product test it counts items over £70 just before the cut and items at or below £70 just after. **Write the coat's ID in each band it qualifies for. What happens if both queries use the latest price? Try again with one snapshot for the whole report.**

The report counts one coat twice. It qualified once at £80 and once at £60. One query over both bands, or two queries sharing one fixed snapshot, counts it once.

The report may trail by a minute. A snapshot current through 09:01:20 is 40 seconds old when the report finishes at 09:02:00. **Can you serve it from cache at 09:02:25?** The report has spent just 25 seconds in the cache, but its view of the data is **65 seconds** old. It's already over the limit.

And if checkout must honor every price change completed before the price check begins, your minimum of 42 is too weak. Someone could already have cut the price again at 43. Use the current authoritative price for that check, even if it means waiting or pausing checkout.

---

*Sources.* The shop and timings are invented. [PostgreSQL snapshots and standby reads, and Meta's cache example](../../../../research/investigations/comparison/replica.md#evidence-checked-after-the-independent-returns) support the mechanisms. The [delayed reply and proposed repair](../../../../research/review/placement.md#0508--three-histories-and-a-failed-remedy) are worked examples.

[Data Systems](../README.md) · [Full sequence · Partition keys and sharding →](../partition-keys-and-sharding/lesson.md) · [Route map](../../month.md#week-2--storing-and-querying-data) · [Short route · Tail latency and throughput →](../../performance/tail-latency-and-throughput/lesson.md)
