# Load balancing · Where should the fourth customer go?

A report is running on application instance A. Instance B has already returned a confirmation. It's A's turn to take the next customer. Do you skip it?

A **load balancer** chooses an instance for each new request. Round robin sends work to A, B, A, B in turn. A second rule sends each new arrival to the instance with the fewest unfinished requests. Count everything assigned to it, including customers waiting in its queue or still waiting for the database. On ties, use whichever instance round robin would have chosen for that arrival. Neither rule knows how expensive the next job will be.

## Take over the desk at second 4

In this invented rush, second zero is 11:59:40. A gets the report then. One request for a distinct available room arrives every second from 1 through 12 inclusive. Every job runs to completion, even when late. The report uses the same snapshot taken at zero under both rules. Customers need answers within four seconds of arrival. The report must finish by noon, at second 20.

Each instance prepares one job at a time in arrival order. Normally the report takes four seconds to prepare and a confirmation takes one. Today A takes three times as long as usual. B is healthy. Each prepared job joins one shared database queue and frees the instance to prepare the next job. The database serves jobs in order of readiness, one second each. Ties go to the earlier original arrival. Process completions before dispatching new work at the same instant.

Trace the first three customers under either rule.

- At 1, B takes customer 1. Preparation ends at 2 and the answer returns at 3.
- At 2, both instances still have one unfinished request. A takes customer 2, who waits behind the report.
- At 3, B takes customer 3. At 4 that request reaches the database and remains active until 5.

**Send customer 4 to A or B.** Write down the earliest answer each route can deliver. Then predict whether your choice will still help if the database takes three seconds per job.

## The two routes

A finishes preparing the report at 12 and customer 2 at 15. Customer 4 would reach the database at 18 and finish at 19, eleven seconds past the deadline of 8. B can prepare customer 4 from 4 to 5 and return the answer at 6. The active counts at dispatch are two on A and one on B.

Continue the same rules through the rush. Round robin sends every even-numbered customer behind the report. Fewest active sends customers 3 through 12 to B. The unlucky second customer stays on A under both rules. Changing dispatch cannot move a job already enqueued.

| Conditions | Round robin, timely customers | Fewest active, timely customers | Report finish, round robin / fewest active |
|---|---:|---:|---:|
| A slow, database takes 1 second | 6 of 12 | 11 of 12 | 13 / 13 |
| Both instances healthy, database takes 3 seconds | 1 of 12 | 1 of 12 | 8 / 8 |
| A slow, database takes 3 seconds | 1 of 12 | 1 of 12 | 20 / 23 |

I'd use fewest active in the first case if the count is current and cheap to obtain. It saves five decisions. The remaining miss is real. If all twelve answers are required on time, this change alone fails.

## Why did the report slip?

With three-second database service, the first customer starts there at 2 and finishes exactly on time at 5. At 4, B still owes customers 1 and 3. A owes the report and customer 2. The tie sends customer 4 to A under **both** rules. The second database completion is at 8. In these schedules even customer 3, due at 7, would already be late in that place. Check the actual queue order before attributing later misses to either instance.

With both slowdowns, the report reaches the database at 12 either way. Round robin gets five customers there ahead of it. They occupy the database from 2 to 17. The report finishes at 20. At 6, A still has three jobs and B has two. Fewest active sends customer 6 to B. The customers ahead of the report are now **1, 3, 5, 6, 7 and 9**. They occupy the database until 20. The report finishes at 23. Moving people through the first queue faster cost the manager the noon deadline and saved no customer deadline.

I'd keep round robin in that last case and work on the shared database. Neither routing rule reduces the work it must do. Replay the same jobs and verify each customer receives exactly one correct decision and the same complete report reaches the manager. Dropping expensive work can make an instance look invitingly idle.

## Switch the starting instance

Restore one-second database service. Suppose B gets the report first and only A is slow. Would you still promise to save five customers by changing routing?

B now starts with four seconds of work. A's first customer needs three. One unfinished request on each instance tells you little about which will become free first. The same replay starting on B gives five timely decisions with round robin and six with fewest active. Before paying to collect counts across the fleet, vary the starting order, service costs and the delay in those counts. A result from one ordering is a reason to run that test.

*Evidence.* The [routing replay](../../../research/extensions/performance.md#load-balancing) gives the scheduling rules and outcomes. The [earlier assignment comparison](../../../research/investigations/capacity.md#what-the-rivals-cost-in-practice) considers known job costs. Here the dispatcher sees only counts.

[Performance and Scalability](README.md) · [Next, decide how long the capacity will last →](capacity-planning.md)
