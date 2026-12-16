# Vertical and horizontal scaling

Every van in a delivery fleet sends a signed mileage reading at the end of a trip. A van keeps the reading on its local device until your service says it’s safe to erase it.

The devices are running out of space. At peak you get 100 readings a second and acknowledge 60. If the vans keep sending and nothing gets dropped, that’s **2,400 more readings waiting every minute**.

You have two quotes at the same hourly price. One buys a bigger database machine. The other doubles the number of machines running your application. Which would you order?

## Where are the readings piling up?

Trace a reading. One of two application machines checks its signature and works out the distance travelled. Then a single database server, the **writer**, records the trip and credits the distance to the van’s total. A standby machine keeps a second copy. Both must save the change to durable storage before the van can erase it.

Upgrading the writer is **vertical scaling**, or scaling up. Adding application machines is **horizontal scaling**, or scaling out. The new machines would all use the same writer.

## Two ways to finish 60

Two test fleets, A and B, report identical rates at the vans. Each sends 100 readings a second and gets 60 acknowledgments back. You can ask for one more count inside the service.

The signature counter reads 100 per second in A and 60 in B. **Where do the 40 extra readings wait in each fleet?** Mark the growing queue. In B, can you tell yet whether the writer could handle 100?

<details>
<summary>Interactive experience · Find forty missing acknowledgments</summary>

Open on twin fleet reports with the send, check and reply counts above. Keep the stage capacities covered. Let the reader mark where the queue will grow, then step through a second of steady traffic. Follow each group of readings from the vans through checking, writing and the standby copy. Match outstanding trips in the service to the same IDs still held on the vans. Erase a local reading only after both copies are durable.

Reveal the tested rates below and apply one quote per fleet. Choose an empty start or let the old fleet run for a minute first. In the latter case carry the 2,400 waiting trips forward in their original queue. Keep input fixed at 100/s and display the maximum rate separately from actual replies. Compare the queue after one and two more minutes. Restore the chosen starting queues before switching quotes.

Use a local browser calculation with the fictional rates below. Pass the smaller of available work and stage capacity through each stage per second, ignoring startup delay. Keep a readable record of arrivals, checks, replies and changes in both queues. Reset to the original reports.

</details>

In A all 100 readings reach the writer each second. Only 60 come out. The other 40 join the queue for writes. In B just 60 reach the writer and it saves every one. The queue grows before the signature checks. A writer that tops out at 60 would look exactly the same here as one that can do 120.

For every 40 trips added to a queue, the vans retain those same 40 readings. Counting those copies again would double the apparent backlog.

Here’s what the separate capacity tests found. Each rate assumes enough work to keep that stage busy. We’ve removed a redundant lookup and allowed for the daily fleet summary. Trips are independent, work divides evenly and preparation overlaps earlier writes. The standby can keep up.

| Test | Each application machine | Writer, including standby |
|---|---:|---:|
| A | 60/s | 60/s |
| B | 30/s | 120/s |

**Pick a quote for each fleet.** Double the capacity of the stage you buy. How many readings can get through both stages each second? If 100 keep arriving, how long will it take to clear a backlog of 2,400?

In A, doubling the two machines’ combined checking rate from 120 to 240 leaves a writer that can still save only 60. I’d upgrade the writer. In B a bigger writer would spend even more time waiting for something to save. I’d add application machines.

Either winning offer can sustain 120/s. Only 100/s arrive. Start empty and no backlog builds. With 2,400 trips already waiting, even an extra 20 completions each second would take two minutes to catch up.

In a real fleet I’d time the actual checks too. If workers spend most of their time trying to get a database connection, work can pile up in front of them even when checking signatures is cheap.

## Read the small print on the second quote

The database allows 24 application connections after reserving enough for the summary and maintenance. Each application machine keeps a pool of up to eight connections ready for reuse. Today that’s at most 16. Prepared readings wait outside the pool until the writer can take them. Each then holds a connection until both copies are safe.

**Set the same limit on all four of B’s machines. Could a fifth join during deployment without the pools claiming more than 24 connections between them?** The quotes assume each connection stays busy for 50 ms per reading. Try 200 ms. Can the four machines still keep up under the limit you’d use for five?

<details>
<summary>Interactive experience · Divide 24 connections among the machines</summary>

Lay four pools beside a strip of 24 places. Begin at eight per pool. Set a common cap from one to eight and add or remove a fifth machine during rollout. Show claims beyond the strip as possible contention. Actual use during rollout is unknown.

For the four steady machines, switch the hold among 50, 200 and 300 ms. Compare the average connection time needed for 25 readings per second with the time each pool can supply. Allow holds to cross second boundaries. Divide the smaller of 24 and the four pools’ combined cap by the hold in seconds. Limit that rate to 120/s for the other stages and compare it with perfect sharing of all 24. Calculate locally and reset to four pools of eight at 50 ms.

</details>

Four pools of eight could claim **32** places. Six each fits exactly until the fifth machine joins and the possible claims rise to 30. With five machines, four each is the largest common cap that fits. A fixed cap can also leave a busy machine waiting while its neighbours have spare connections. Sharing one pool across machines could help at the price of another service to operate.

To keep up, each of the four machines must handle 25 readings a second. At 50 ms each, that’s 1,250 milliseconds of connection time every second. One connection alone can supply only 1,000.

| Time holding a connection | Average connections needed per machine at 25/s |
|---|---:|
| 50 ms | 25 × 0.05 = 1.25 |
| 200 ms | 25 × 0.20 = 5 |
| 300 ms | 25 × 0.30 = 7.5 |

At 200 ms, four connections per machine would let the four machines finish only **80/s** between them. Five connections each could cover 100/s, but a fifth machine with the same allowance could take the total to 25. I’d plan how to redistribute the connections during deployment.

At 300 ms the fleet needs 30 connection-seconds every second. Even sharing all 24 perfectly caps the fleet at **24 ÷ 0.30 = 80 readings a second**. I’d reopen both quotes and find out what’s keeping those connections busy.

Before spending real money, replay the fleet’s actual sends, count refusals and verify the daily summary. Send the same trip twice and check the van gets credit once. In a failure drill, take the writer offline and check that every acknowledged trip survives. The rates above assume correct writes and no failures. Price any standby upgrade and measure disruption during the change too.

## Optional · The vans all send on the same clock

The devices need 990 of every 1,000 readings acknowledged within 100 ms of the original send. Compare two ten-second runs, starting empty. In one, readings arrive 10 ms apart. In the other, twenty arrive together every 200 ms. Both start at zero and average 100 per second.

Take A with the bigger writer. Alternate between the two application machines. Each checks one signature at a time in 16⅔ ms. The writer starts the next ready reading every 8⅓ ms if there’s work and a connection available. Ties go in input order. Each write finishes 50 ms after it starts, so several can overlap. A reply at exactly 100 ms counts.

**How many vans in the first batch hear back in time?**

<details>
<summary>Interactive experience · Line up twenty vans at the same instant</summary>

Start an independent local replay of upgraded A with two pools of eight and 50 ms holds. Switch between even sends and batches. Align the first twenty readings by send time, with marks for signature completion, write start, reply and each van’s 100 ms deadline. Step between adjacent replies to find the last one on time. Keep fractional times exact in ticks of 1/1,200 second.

Extend the run through the last reply, recording the number still waiting at ten seconds separately from the timely count. Leave a table of times for the selected batch. Reset to an empty system before changing the arrival pattern.

</details>

The first write starts at 16⅔ ms and finishes at 66⅔ ms. Replies follow every 8⅓ ms. The fifth lands exactly at 100 ms. The sixth is late.

The twentieth write starts at 175 ms. The writer could start again at 183⅓ ms. The next batch’s first signature is ready at 216⅔ ms, so it gets straight in, even though the previous batch’s last reply is still due at 225 ms. Five timely replies in each of fifty batches gives **250**.

For B with four machines, checking a signature takes 33⅓ ms. The first reply arrives at 83⅓ ms, leaving time for just two more. For every row below, deal readings to the machines in turn. A machine rated at 30 per second takes 1/30 of a second per check. A writer rated at 120 per second can start a write every 1/120 of a second. Apply the same rule to the other rates. Allow eight connections per machine with two machines and six each with four.

| Test and purchase | Timely out of 1,000, evenly spaced | Timely out of 1,000, batched | Still pending at 10 s, even / batched |
|---|---:|---:|---:|
| A, bigger writer | 1,000 | 250 | 6 / 3 |
| A, four machines | 6 | 3 | 403 / 403 |
| B, bigger writer | 4 | 2 | 404 / 404 |
| B, four machines | 1,000 | 150 | 8 / 5 |

Follow even the last reading through its reply. A van that sent at 9.99 seconds can still get a timely reply after the run ends.

For evenly spaced readings both shortlisted offers pass. For the batches I’d sign neither. Test faster checks or shorter writes against the devices’ original clocks. Making vans wait in a queue before starting the timer would hide the delay.

---

*Sources.* The [equal-cost comparison](../../../../research/extensions/performance.md#vertical-or-horizontal-growth) and [deadline simulation](../../../../research/extensions/performance.md#test-a-deadline-at-the-same-average-demand) supply the rates and timings adapted here. [Figma’s account of upgrading its writer](../../../../research/extensions/performance.md#reading-notes) describes several changes together. The prices and doubling of the writer’s rate are assumptions.

[Performance and Scalability](../README.md) · [Full sequence · Load balancing →](../load-balancing/lesson.md)
