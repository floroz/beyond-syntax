# Partition keys and sharding

A warehouse has one blue tent left. A camping shop sells it online just as a hiking shop sells it over the phone. The shops use the same warehouse software. Which database gets to say who bought the tent?

You're planning for a summer sale in this fictional business. Today one database handles every order. It can check the stock, deduct a unit and record the sale together, making a second buyer wait for the outcome. At peak times orders are starting to miss their deadlines. The team wants to give each shop its own database before the rush.

## Follow the last tent

A **shard** holds part of the data and has a writer that can accept changes independently. A **partition key** is the value you use to decide where a record goes. With shop ID as the key, each shop can keep its own orders together.

Suppose the shops end up on different writers. Both start with an accurate copy of the stock count. They can accept an order when their own count is positive and send stock updates to each other afterward.

**What does each writer record if both sales finish before either update arrives?** What count would you expect to see locally if you went looking for the mistake?

Each writer records one sale and a remaining count of zero. You won't find a negative count on either machine. You'll find two customers expecting the same tent.

You could make both writers ask a common stock service to decide, then arrange for the stock change and the sale to succeed or fail together across the two systems. That adds another place an order can wait or fail.

Here every order ships from one warehouse. Warehouses have separate stock and never borrow from each other. I'd try **warehouse ID** as the key. An order and all the stock it needs now reach the same writer. Finding all orders for one shop may take calls to several writers.

## Before moving the orders

A slow order tells you little about which work to move. Imagine three different findings from the busiest minute.

**The stock report uses most of the storage reads.** First try cutting redundant work in the report. If the report can trail the live count a little, try a read replica, a copy that follows the writer. Check its actual delay and repeat the peak with reports falling back to the writer when the copy is too far behind. Measure the combined change. You could easily count the same saved work twice.

**Deleting old records disrupts orders.** A database can keep one table in several local parts, or **partitions**. If the retention policy allows it, you can retire a whole part of finished history at once. There's still one writer.

Be careful with the split date. Suppose an unpaid cart holds the last tent from 23:30 until 00:30. A sale at 00:15 that checks only records created today misses 15 minutes of the hold. Dropping yesterday's records at midnight makes the same mistake. I'd keep live holds together and split only history that's safe to retire.

**The sales themselves exceed one writer's capacity.** Check the largest suitable machine with backups and recovery protection in place. If it still falls short, take the warehouse key out for a trial.

## Draw the map

In the same peak minute, three warehouses each need 60 units of the resource that runs out first. Each writer can safely supply 100 units per minute. Assume costs add up unchanged and a warehouse must stay whole. These are illustrative numbers.

**Can you assign the three warehouses to two writers? How many writers would you buy if you could choose the assignment?**

| Writer | First attempt | Load |
|---|---|---:|
| 1 | Coast and Valley | 120 |
| 2 | Hill | 60 |

Move Valley to the second writer and the overload follows it. Two writers offer 200 units against a demand of 180, yet whichever one takes two warehouses needs 120. Three writers can take one warehouse apiece. A hash, a function that turns each key into a placement, can still put two on the same writer. Inspect the map it produces.

## Optional · One warehouse gets the summer contract

Coast now needs 115 units out of a total 240 in the peak minute. With four writers the average falls to 60. Would a fifth help?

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

*Sources.* The warehouse story is invented. The [placement calculations](../../../research/knowledge/sharding.md#can-this-layout-possibly-work) and [independent checks](../../../research/review/placement.md#independent-recomputation) use constructed loads. [Figma's account](../../../research/investigations/placement.md#what-changed-at-figma) describes a real sequence of database changes under different constraints.

[Data Systems](README.md) · [Full sequence · Tail latency and throughput →](../performance/tail-latency-and-throughput.md)
