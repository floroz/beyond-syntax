# Vertical and horizontal scaling · Which purchase gets you to 100 confirmations a second?

You moved the report out of the worst minute and removed a repeated lookup. The next morning still brings 100 eligible requests per second for distinct rooms. The service finishes 60 confirmations per second. With no refusals or departures, each further minute at those rates adds 2,400 unfinished requests.

The desk has two application instances. Each prepares a request, then asks the same database to commit it. The writer checks for overlaps. A confirmation waits until the change has reached durable storage on the writer and a separate standby. That protection stays in every version.

## Spend the same two units twice, on paper

You can **scale up** by buying a larger database host that doubles the writer's sustainable rate, or **scale out** by adding two identical application instances. Either costs two extra budget units per hour. The standby is already large enough for both. You can afford only one. The noon report has its own fixed allowance already deducted from the rates below.

These are two invented workload tests. Each confirmation costs one unit of application work and one database call, with the time per unit varying by test. Assume evenly distributed requests, enough runnable work and independent application capacity. Prepared jobs wait outside the connection pool until the writer can take them. Each then holds a connection for 50 ms through both durable writes. Several writes can be in progress together.

| Workload | Each application instance can prepare | Writer can commit, including standby wait |
|---|---:|---:|
| A · Costly writes | 60 per second | 60 per second |
| B · Costly preparation | 30 per second | 120 per second |

**Choose a purchase for each workload.** Before reading on, locate the waiting customers. If all you had seen was the original 60 completions per second, which additional measurement would have settled the purchase?

## Follow one second of work

Each confirmation has to pass through both stages. The application instances can share preparation, so add their rates. A job that finishes preparation still has the entire commit ahead of it. The slower stage sets the ceiling on sustained throughput.

For A, the two applications can already prepare 120 per second. Sending 100 to the writer leaves 40 more waiting every second. Four applications could prepare 240 but the same writer could still commit only 60. The larger writer raises the ceiling to 120.

For B, the applications can send only 60 to a writer that could accept 120. Doubling the writer's capacity leaves it waiting for work. Four applications can feed it 120.

| Maximum sustained confirmations per second | Today | Larger writer | Four applications |
|---|---:|---:|---:|
| A | 60 | 120 | 60 |
| B | 60 | 60 | 120 |

I'd shortlist the larger writer for A and the extra instances for B. Measure time waiting to begin preparation and time waiting for the writer, plus completions at each stage. A full application queue can also form when its workers are stuck waiting for database connections. Trace those holds before attributing the queue to preparation.

## Find the hidden bill on the four-instance order

The writer allows 24 application connections after reserving the report and maintenance allowance. Each application currently allows eight. What happens after the purchase?

The fleet's maximum demand rises from 16 to 32. Four pools capped at six each fit the budget exactly. If you start a fifth instance during a rolling update, it has no allowance until another pool shrinks or closes. This gives up some flexibility if most customers land on one instance. A common pool could lend spare places across instances at the cost of another shared dependency.

Check whether six can do the work. At 25 confirmations per second per instance, a 50 ms hold uses 1.25 connections on average. A 200 ms hold uses five. At 300 ms the same flow needs 7.5. Even perfect pooling cannot sustain 100 per second with 24 places held for 300 ms apiece. The ceiling becomes `24 / 0.3 = 80` per second. I'd reopen the purchase decision and target the hold time or the database limit.

## Would you sign the order for a burst of 20?

The desk needs 990 of 1,000 decisions within 100 ms of arrival. Compare ten seconds of evenly spaced customers with twenty arriving together every 200 ms. Both bring 100 per second. Start empty, alternate instances in turn and let the writer start one transaction every `1 / rate` seconds when work is ready. Each instance prepares one job at a time. Follow all requests through completion.

| Purchase | Timely decisions out of 1,000, evenly spaced | Timely decisions out of 1,000, in batches |
|---|---:|---:|
| A, larger writer | 1,000 | 250 |
| A, four instances | 6 | 3 |
| B, larger writer | 4 | 2 |
| B, four instances | 1,000 | 150 |

Trace the first batch for A with the larger writer. The first job finishes preparation at 16⅔ ms and commits at 66⅔ ms. Another can commit every 8⅓ ms. The fifth finishes exactly at 100 ms. The sixth misses. The last write starts at 175 ms. The writer can start again at 183⅓ ms. When the next batch’s first job is ready at 216⅔ ms, the previous batch’s last reply is still due at 225 ms. The writes overlap. Five timely decisions per batch times 50 batches gives 250. For B with four instances, preparation takes 33⅓ ms, leaving only three timely finishes per batch.

I'd approve the shortlisted purchases for the even flow under these assumptions. For the bursts I'd approve neither. Delaying submissions at the desk still spends the customer's 100 ms. Test cheaper preparation or shorter commits against the original arrival clock.

## Sign off on the result

A ceiling of 120 doesn't guarantee a waiting customer will hear back in time. Replay the same arrivals and report cutoff under each configuration. Count decisions by the desk's deadline, refused and outstanding requests, and verify that the complete report arrives by noon. Inject two overlapping claims on one room and check that at most one confirms. Check the acknowledged records after a writer failure as well. If the apparent gain came from skipping the standby wait, the comparison has changed the promise.

*Evidence.* The [matched capacity model](../../../research/extensions/performance.md#vertical-or-horizontal-growth) uses hypothetical prices and rates. The [Figma account](../../../research/investigations/placement.md#what-changed-at-figma) describes several changes together. It cannot price either purchase for the desk.

[Performance and Scalability](README.md) · [Next, route work across the instances →](load-balancing.md)
