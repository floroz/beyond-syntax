# Cutover · How late can we turn back?

At 07:50 the desk announces a four-minute pause to move booking authority from A to B. The last public change is still on A and has been copied to B. For the timing exercise assume all writers have stopped and the private test leaves no lasting effects. **By 07:54 a customer must be able to book again**, even if B fails its last test.

The team has rehearsed these costs, including the queued requests waiting at reopening.

| Step | Time |
|---|---:|
| Test B privately, with no external effects | 45 s |
| Open B after a successful test | 15 s |
| Recognize a failure and decide to return | 20 s |
| Restore usable service on A after that decision | 70 s |

The private test can fail on its last instruction. Opening after a pass is assumed reliable here. At 07:51:50 the copy checks finish. You can start the private test immediately. Do you?

## Run the clock both ways

Start now and a pass gets you to 07:52:50. A last-instruction failure arrives at 07:52:35. The team decides by 07:52:55 and A opens at **07:54:05**. Even the fast failure response breaks the promise.

Work backward. Reserve 90 seconds to recognize trouble and return, leaving 07:52:30 as the latest failure. Subtract the entire test. Start by **07:51:45**. At 07:51:50 I'd begin returning to A, losing the morning's migration opportunity. If a rehearsal can safely shorten the private test by ten seconds, the same choice flips with five seconds to spare.

## Someone finds a sleeping job

An overnight job read yesterday's balance on A. It can wake up after the route change and issue a refund. Is there still a timed exit? Try switching the route in a rehearsal, then waking the job in three ways.

1. **Keep the old connection.** Can its open transaction still finish on A? If so, B's certified final position can miss a change.
2. **Reconnect the old program.** It now reaches B. Can it write yesterday's balance there or send a payment directly?
3. **Deliver the old message to a new worker.** Does it trust the amount embedded yesterday, or check the current balance and operation identity again?

Block obsolete commits at the store and obsolete dispatches where payments are authorized. Account for work already in progress, including sends outside the store. Require each trial to fail safely or revalidate before acting. Reconcile actual writers against schedules, active sessions and committed work. A silent job need never appear in a sample of morning requests.

An unknown payment can put a refund on hold while independent bookings resume. An unidentified writer that could still change bookings puts both opening times in doubt. Tell the desk which decisions are blocked and when to expect another update.

## One change after opening

B accepts its first public cancellation. A still shows the room occupied. Could you use the rehearsed 70-second return now?

Only if that rehearsal included transferring and verifying the new cancellation, its retry result and any later work under exclusive control. Otherwise switching back could admit someone whose booking was cancelled. A late return now needs its own migration plan.

*Evidence.* These times are invented. [The failed opening test](../../../research/review/histories.md#migration) and [the writer inventory](../../../research/investigations/migration.md#prove-who-can-still-act) explain the assumptions. GitLab's account describes missed scheduled work in rehearsal. It doesn't establish that a job escaped during its move.

[Reliability](README.md) · [Next, test yesterday's release on today's data →](rollback.md)
