# Partition keys and sharding

Two shops submit order slips at the same time.

| Slip | Shop | Ships from | Item |
|---|---|---|---|
| 61 | Camping, online | Coast | One blue tent |
| 62 | Hiking, by phone | Coast | One blue tent |

Coast has one blue tent left. Today both orders go to the same database. It checks the stock, deducts a unit and records the sale together. The second buyer waits for the outcome.

At peak times orders are starting to miss their deadlines. The team wants to give each shop its own database before the summer sale. Under that plan, which database gets to say who bought the tent?

## Follow the last tent

Call the database that accepts changes to a set of records its **writer**. Splitting the records into groups with independent writers is **sharding**. The value that decides where a record goes is its **partition key**. With shop ID as the key, each shop can keep its own orders together.

Every order ships from one warehouse. Warehouses have separate stock and never borrow from each other. Route by shop and each shop's writer gets a copy of Coast's stock count, one tent. Route by warehouse and Coast's writer alone keeps that count. Each writer finishes one sale at a time. It accepts a sale if its own count is positive, deducts the unit and records the order together, then sends any updates to other writers.

**Choose a key and hold back the updates. Process both slips, then count the tents dispatch owes. Try the other key. Where would you look for all of the camping shop's orders if it also sells goods from Hill?**

<details>
<summary>Interactive experience · Route two orders for the last tent</summary>

Set the slips above two writers and a dispatch shelf holding one tent. Choose shop or warehouse. Draw each slip's route to the writer that can approve it, placing different shops on separate writers in the shop trial and Coast and Hill apart in the warehouse trial.

Hold messages between writers, pick which sale goes first and step through both attempts. Each writer finishes one stock check, deduction and order record together before taking another request. Reveal its remaining count and accepted IDs. Open dispatch to match committed slips to physical units, then trace a shop history lookup across both warehouses.

Reset the local model to one tent for each routing choice. Each writer makes its own decisions. There is no shared stock service in this trial.

</details>

Route by shop and the camping writer records 61 against its copy of the stock. The hiking writer records 62 against its own copy. Both counts read zero. The first place you'll see the shortage is dispatch, with two committed slips and one tent. Delivering an update now can't take back a promise already made.

You could make both writers ask a common stock service to decide, then arrange for the stock change and the sale to succeed or fail together across the two systems. That adds another place an order can wait or fail.

Route by **warehouse ID** and both slips arrive at Coast's writer. If 61 gets there first, 62 finds zero left. The camping shop now has to ask both Coast and Hill for its order history. I'd accept that extra work here to keep the stock decision in one place.

## Before moving the orders

A slow order tells you little about which work to move. Imagine three different findings from the busiest minute. In one case a stock report dominates reads. In another, deleting old orders stalls new ones. In the third, sales alone overwhelm the writer.

You could narrow the report to just the stock it needs, keep finished orders in batches you can retire together, or give Hill its own writer. **For each finding, pick the first change you'd test. Trace a Hill sale before and after. Which work leaves the original writer?**

<details>
<summary>Interactive experience · Trace the work behind a late order</summary>

Choose a finding and start with one writer. Trace a stock report and one sale each at Coast and Hill. Narrowing the report keeps it on the writer. Moving Hill to a second writer sends Hill's sale there. Retiring finished history leaves both sales on the original writer.

Route the report to a copy, then let the copy fall too far behind and repeat the report on the writer. In a separate history trial, hold the last tent from 23:30 to 00:30. At midnight retire all of yesterday's records or only finished ones. Try selling the tent at 00:15. Search today's records alone or all remaining records. Show which holds survive and which the search sees. Approve the sale only if the check finds no live hold. Reset between trials. Trace these requests locally without predicting how long they take.

</details>

**The stock report uses most of the storage reads.** Suppose the report fetches every stock record just to list the tents at Coast warehouse. Ask the database for those rows alone. If it still reads every record to find them, try an index, an ordered lookup by warehouse and product type. Replay the busy minute. Do you get the same list with fewer reads? Do orders meet their deadlines once you include the cost of maintaining the index?

If the report can trail the live count a little, try a read replica, a copy that follows the writer. Check its actual delay and repeat the peak with reports falling back to the writer when the copy is too far behind. Measure the combined change. A read you eliminated can't also count as a read you moved.

**Deleting old records disrupts orders.** A database can keep one table in several local parts, or **partitions**. If the retention policy allows it, you can retire a whole part of finished history at once. There's still one writer.

Suppose an unpaid cart holds the last tent from 23:30 until 00:30. A sale checks for live holds using the date each hold began. **At midnight, retire yesterday's records. Would the check let a new buyer take the tent at 00:15? Now keep yesterday's records but search only today's.**

Both checks would let the sale through with 15 minutes left on the hold. I'd keep live holds together and split only history that's safe to retire.

**The sales themselves exceed one writer's capacity.** The first two changes still send every Hill sale to the original writer. Check the largest suitable machine with backups and recovery protection in place. If it still falls short, take the warehouse key out for a trial.

## Draw the map

In the same peak minute, three warehouses each need 60 units of the resource that runs out first. Each writer can safely supply 100 units per minute. Assume costs add up unchanged and a warehouse must stay whole. These are illustrative numbers.

**Assign Coast, Valley and Hill to two writers. Write down the busiest writer's load after each move. How many writers would you buy if you could choose the assignment?**

<details>
<summary>Interactive experience · Fit whole warehouses onto the writers</summary>

Start with three 60-unit warehouse cards and two empty columns marked at 100. Choose a named destination for each card. Show each writer's total, any excess above the line and the unassigned work. Keep the system total beside the busiest writer. Add a third column and choose the placements again.

Switch to a separate summer minute with Coast at 115, Valley at 65 and Hill at 60. Try four writers, then five. Leave cards whole and let the reader inspect every assignment. The browser sums these invented loads for one minute at a time, with identical capacity and no added cost for moving work.

</details>

Here's one attempt.

| Writer | First attempt | Load |
|---|---|---:|
| 1 | Coast and Valley | 120 |
| 2 | Hill | 60 |

Move Valley to the second writer and the overload follows it. Two writers offer 200 units against a demand of 180, yet whichever one takes two warehouses needs 120. Three writers can take one warehouse apiece. A hash, a function that turns each key into a placement, can still put two on the same writer. Inspect the map it produces.

## One warehouse gets the summer contract

Start a new peak minute. Coast needs 115 units, Valley 65 and Hill 60. With four writers the average falls to 60. With five it falls to 48. **Can any placement keep every writer within 100?**

Someone still has to take all 115. This uneven concentration of work is called **skew**. For equal writers, two quick checks give a lower bound on the busiest writer's load.

```text
larger of (work for the heaviest key, total work / number of writers)
```

Someone gets the heaviest key and someone carries at least the average. Either number can rule out a plan. In the three-warehouse example the bound for two writers was only 90. The map showed why that wasn't enough.

Coast could use a bigger writer. Or perhaps it has two depots with separate stock. If each order still ships from just one depot, measure the work for both depots in the **same minute** and try the smaller key. Allow an order to draw from both depots and you'll need a way to coordinate that sale again.

## When I'd keep one writer

Suppose a cheaper report and a larger database handle the forecast peak, even during maintenance and fallback. I'd stay there if that buys enough time for another review, preparation, a failed move and a retry. A split also costs temporary space for copies, new routing, recovery of the routing information alongside the data and another move when demand shifts.

There's a separate reason to split. If one warehouse must keep selling through another's database failure, stall one database in a test. Follow a healthy order through the router and the workers that handle requests. If all the workers are waiting for the failed database, even a perfectly balanced map leaves everyone stuck.

---

*Sources.* The warehouse story is invented. The [placement calculations](../../../../research/knowledge/sharding.md#can-this-layout-possibly-work) and [independent checks](../../../../research/review/placement.md#independent-recomputation) use constructed loads. [Figma's account](../../../../research/investigations/placement.md#what-changed-at-figma) describes a real sequence of database changes under different constraints.

[Data Systems](../README.md) · [Full sequence · Tail latency and throughput →](../../performance/tail-latency-and-throughput/lesson.md)
