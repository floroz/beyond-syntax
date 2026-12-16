# Vertical and horizontal scaling

Every van in a delivery fleet sends a signed mileage reading at the end of a trip. A van keeps the reading on its local device until your service says it’s safe to erase it.

The devices are running out of space. At peak you get 100 readings a second and acknowledge 60. If the vans keep sending and nothing gets dropped, that’s **2,400 more readings waiting every minute**.

You have two quotes at the same hourly price. One buys a bigger database machine. The other doubles the number of machines running your application. Which would you order?

## Where are the readings piling up?

Trace a reading. One of two application machines checks its signature and works out the distance travelled. Then a single database server, the **writer**, records the trip and credits the distance to the van’s total. A standby machine keeps a second copy. Both must save the change to durable storage before the van can erase it.

Upgrading the writer is **vertical scaling**, or scaling up. Adding application machines is **horizontal scaling**, or scaling out. The new machines would all use the same writer.

Here are two invented test results that could explain the 60 acknowledgments a second. Each rate is how much that stage could handle if it had enough work. We’ve already removed a redundant lookup and allowed for the daily fleet summary in every rate.

| Test | Each application machine | Writer, including the standby |
|---|---:|---:|
| A | 60 readings/s | 60 readings/s |
| B | 30 readings/s | 120 readings/s |

Either quote doubles the capacity of the stage it pays for. The standby can already keep up. Readings are for independent trips, machines share the work evenly and preparation can continue while earlier writes finish.

**In each test, where are the extra 40 readings piling up every second? Which offer would you take to stop the backlog growing?**

## Two ways to finish 60

In A the two machines together can check 120 signatures a second. They can send all 100 readings on to the writer, where 40 more pile up each second. Four machines could check 240. The writer would still save 60.

In B the two machines together can check only 60. The other 40 readings a second are waiting for signature checks. A bigger writer would spend even more time waiting for something to save.

| Maximum sustained acknowledgments per second | Today | Bigger writer | Four application machines |
|---|---:|---:|---:|
| A | 60 | **120** | 60 |
| B | 60 | 60 | **120** |

I’d shortlist the bigger writer in A and the extra machines in B. To tell which situation you’re in, time the actual signature checks and count completions at both stages. If the application workers spend most of their time trying to get a database connection, a long queue in front of them can be misleading.

## Read the small print on the second quote

The database allows 24 application connections after reserving enough for the summary and maintenance. Each application machine keeps a pool of up to eight connections ready for reuse. Today that’s at most 16. With four machines it’s **32**.

Cap each machine at six and all four fit. That leaves nothing for a fifth machine starting up during a rolling update. It can also leave a busy machine waiting while its neighbours have spare connections. Sharing one pool across machines could help with uneven traffic at the price of another service to operate.

Can six connections per machine carry the traffic in B? To keep up, each of the four machines must handle 25 readings a second. Prepared readings wait outside the pool until the writer can take them. Each then holds a connection until both copies are safe. At 50 ms per reading, the 25 readings need 1,250 milliseconds of connection time every second. One connection alone can supply only 1,000.

| Time holding a connection | Average connections needed per machine at 25/s |
|---|---:|
| 50 ms | 25 × 0.05 = 1.25 |
| 200 ms | 25 × 0.20 = 5 |
| 300 ms | 25 × 0.30 = 7.5 |

The quotes assume 50 ms. At 300 ms, even sharing all 24 connections perfectly would cap the fleet at **24 ÷ 0.30 = 80 readings a second**. I’d reopen both quotes and find out what’s keeping those connections busy.

Before spending real money, replay the fleet’s actual sends, count refusals and verify the daily summary. Send the same trip twice and check the van gets credit once. In a failure drill, take the writer offline and check that every acknowledged trip survives. The rates above assume correct writes and no failures. Price any standby upgrade and measure disruption during the change too.

## Optional · The vans all send on the same clock

The devices need 990 of every 1,000 readings acknowledged within 100 ms of the original send. Compare two ten-second runs, starting empty. In one, readings arrive 10 ms apart. In the other, twenty arrive together every 200 ms. Both start at zero and average 100 per second.

Take A with the bigger writer. Alternate between the two application machines. Each checks one signature at a time in 16⅔ ms. The writer starts the next ready reading every 8⅓ ms if there’s work and a connection available. Ties go in input order. Each write finishes 50 ms after it starts, so several can overlap. A reply at exactly 100 ms counts.

**How many vans in the first batch hear back in time?**

The first write starts at 16⅔ ms and finishes at 66⅔ ms. Replies follow every 8⅓ ms. The fifth lands exactly at 100 ms. The sixth is late.

The twentieth write starts at 175 ms. The writer could start again at 183⅓ ms. The next batch’s first signature is ready at 216⅔ ms, so it gets straight in, even though the previous batch’s last reply is still due at 225 ms. Five timely replies in each of fifty batches gives **250**.

For B with four machines, checking a signature takes 33⅓ ms. The first reply arrives at 83⅓ ms, leaving time for just two more. For every row below, deal readings to the machines in turn. A machine rated at 30 per second takes 1/30 of a second per check. A writer rated at 120 per second can start a write every 1/120 of a second. Apply the same rule to the other rates and keep the connection caps above.

| Test and purchase | Timely out of 1,000, evenly spaced | Timely out of 1,000, batched | Still pending at 10 s, even / batched |
|---|---:|---:|---:|
| A, bigger writer | 1,000 | 250 | 6 / 3 |
| A, four machines | 6 | 3 | 403 / 403 |
| B, bigger writer | 4 | 2 | 404 / 404 |
| B, four machines | 1,000 | 150 | 8 / 5 |

Follow even the last reading through its reply. A van that sent at 9.99 seconds can still get a timely reply after the run ends.

For evenly spaced readings both shortlisted offers pass. For the batches I’d sign neither. Test faster checks or shorter writes against the devices’ original clocks. Making vans wait in a queue before starting the timer would hide the delay.

---

*Sources.* The [equal-cost comparison](../../../research/extensions/performance.md#vertical-or-horizontal-growth) and [deadline simulation](../../../research/extensions/performance.md#test-a-deadline-at-the-same-average-demand) supply the rates and timings adapted here. [Figma’s account of upgrading its writer](../../../research/extensions/performance.md#reading-notes) describes several changes together. The prices and doubling of the writer’s rate are assumptions.

[Performance and Scalability](README.md) · [Full sequence · Load balancing →](load-balancing.md)
