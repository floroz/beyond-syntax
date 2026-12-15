import type { ComponentType, ReactNode } from 'react'
import type { Id } from '../model'
import type { LabProps } from './Playback'
import { Payroll } from './Payroll'
import { Backlog } from './Backlog'
import { Replication } from './Replication'
import { Retries } from './Retries'

type Essay = {
  Lab: ComponentType<LabProps>
  opening: ReactNode
  invitation: string
  trade: ReactNode
  change: string
  question: string
  hint: string
  reasoning: ReactNode
  takeaway: string
}

export const essays: Record<Id, Essay> = {
  '01.01': {
    Lab: Payroll,
    opening: (
      <>
        <p>
          “Can we run the import every five minutes?” Payroll has a good reason to ask. Twelve
          adjustments missed the bank cutoff last month. All twelve were eventually approved.
        </p>
        <p>
          Right now an hourly job picks up approved adjustments. Processing and bank submission take
          another eight minutes. The bank must receive the file by <strong>16:00</strong>.
        </p>
        <p>
          Look at two of the misses. A was approved at 15:32. B was approved at 16:02. The team can
          change the schedule today, but every run locks the ledger for 90 seconds.
        </p>
      </>
    ),
    invitation:
      'Pick an interval and run payroll. Which payment can you rescue? Move A’s approval to 15:48 and see if your choice still works.',
    trade: (
      <>
        <h2>Work backward from the bank</h2>
        <p>
          With eight minutes of work left, the latest useful import is 15:52. The hourly job has
          already run at 15:00. By the time it wakes up at 16:00, even A will miss.
        </p>
        <p>
          Five-minute imports pick up A at 15:35. A fifteen-minute schedule picks it up at 15:45.
          Both work. Neither can reach back in time for B. Changing B’s outcome means asking who can
          approve it earlier.
        </p>
        <h3>What does “on time” mean?</h3>
        <p>
          <strong>Requirements elicitation</strong> means drawing out what people need, including
          the rules they take for granted. Payroll can tell you when an approval is due. The
          submission team can tell you what proof the bank accepts. You need both answers to judge
          the change.
        </p>
        <p>
          Ask for the full set of adjustments approved by the agreed deadline. What fraction missed
          the bank cutoff? Replay the twelve misses with their real timestamps, and count late
          approvals separately. These two examples can’t tell you the split.
        </p>
        <h3>Price the extra runs</h3>
        <p>
          Twelve 90-second locks consume 18 minutes of an hour. Four consume six minutes. That’s 30%
          versus 10% of the hour, assuming a fixed lock per run. Actual disruption depends on who
          needs the ledger during those windows.
        </p>
        <p>
          I’d test fifteen minutes first if the other eligible cases look like A. An approval at
          15:48 changes the choice. The five-minute job could still make it. The fifteen-minute job
          would be too late.
        </p>
      </>
    ),
    change: 'The dispatch desk',
    question:
      'Routes are ready at 08:00. Drivers get the keys at 08:20 and need both to leave. Would finishing the routes at 07:55 bring departure forward?',
    hint: 'Which event is holding the driver back?',
    reasoning: (
      <p>
        If key pickup stays at 08:20, the driver still leaves at 08:20. I’d ask what triggers key
        handover. If the desk starts a twenty-minute check when the route arrives, finishing five
        minutes earlier could move both events.
      </p>
    ),
    takeaway:
      'Before changing a schedule, identify the last event you can still move and the deadline it has to meet.',
  },
  '01.03': {
    Lab: Backlog,
    opening: (
      <>
        <p>
          It’s Monday. The review queue holds <strong>600 cases</strong>, and a contractor offers to
          clear 400 before the team starts. On Tuesday you’ll have the same staff as before.
        </p>
        <p>
          Every workday, 90 new cases arrive and 30 come back for another pass. The team clears 100.
          The manager wants to know whether the extra help will fix the delay.
        </p>
        <p>
          Suppose better intake instructions could prevent some of those returns. How many would you
          need to prevent each day to keep the benefit of the cleanup?
        </p>
      </>
    ),
    invitation:
      'Run the cleanup for 20 workdays. Then change how many returns you prevent and compare the slopes.',
    trade: (
      <>
        <h2>Count the queue twice</h2>
        <p>
          The cases on the desk are a <strong>stock</strong>, measured at a point in time. Arrivals
          and departures are <strong>flows</strong>, measured over a period. Write their units down.
          You can subtract 100 cases per day from 120 cases per day. You need a duration before you
          can add that difference to the queue.
        </p>
        <p>
          After the cleanup, 200 cases remain. Every day adds 20 more. Twenty workdays later, the
          contractor’s 400 empty places have all filled up.
        </p>
        <h3>Find the flat line</h3>
        <p>
          Prevent 20 returns and arrivals fall to 100. The line goes flat. The 200 cases still there
          on Monday are a queue the team will keep carrying, even as the individual cases change.
        </p>
        <p>
          To shrink the queue at current capacity, prevent more than 20. The example lets you
          prevent all 30. A real team needs to sample returned cases and see which ones a clearer
          form would actually avoid.
        </p>
        <h3>When would you take the offer?</h3>
        <p>
          I’d buy the cleanup if we needed breathing room to test a change to intake. I’d also track
          the age of each case from its first submission, across every return. A shrinking queue can
          hide a handful of people who have waited for months.
        </p>
      </>
    ),
    change: 'A disk running out of space',
    question:
      'A volume gains 80 GB each day and deletes 70 GB. How long will another 300 GB buy? What changes if daily deletion rises to 80 GB?',
    hint: 'Separate the capacity added once from the daily change.',
    reasoning: (
      <p>
        At 10 GB of net growth per day, 300 GB buys 30 more days. Deleting 80 GB daily holds usage
        steady. Existing files still occupy space, so I’d check the free space left before relying
        on that fix.
      </p>
    ),
    takeaway:
      'A one-time intervention changes the starting point. The balance of arrivals and departures determines what happens next.',
  },
  '05.08': {
    Lab: Replication,
    opening: (
      <>
        <p>
          You change your shipping address from 2 Pine St to <strong>8 Maple St</strong>. The site
          says “Saved.” You refresh to check the postcode. There’s the old street again.
        </p>
        <p>
          The database that accepts writes, the <strong>primary</strong>, has committed version 42.
          A nearby copy, the <strong>replica</strong>, still answers queries with version 41. The
          time it takes for the change to become visible there is replication lag.
        </p>
        <p>
          Your read arrives now. The nearby route takes 12 ms. A round trip to the primary takes 120
          ms. In this example there’s one writer, it stays healthy and no one else edits the
          address.
        </p>
      </>
    ),
    invitation:
      'Choose where to read. Then slow down the replica and compare a fixed 100 ms pause with waiting for version 42.',
    trade: (
      <>
        <h2>The save held. The read went elsewhere.</h2>
        <p>
          Here the primary can acknowledge a write while a replica is still catching up. Even after
          receiving a change, the replica has to apply it before a query can see it. A fast read of
          version 41 says nothing about whether the primary lost version 42.
        </p>
        <p>
          Sending the editor back to the primary works under our assumptions. It also adds a long
          trip to this refresh and puts more traffic on the one machine handling writes.
        </p>
        <h3>Carry a minimum version</h3>
        <p>
          For the editor I’d promise <strong>read-your-writes</strong>. After a successful save,
          that session should see its own update or something newer. Return a marker for the commit
          with the save response. Carry it on the next read, even if a different application server
          handles it.
        </p>
        <p>
          A replica can serve that read once it has applied changes through the marker. In the first
          run, waiting 80 ms and then reading locally takes 92 ms. With longer lag, the same policy
          costs 372 ms. If that exceeds the time you can spend, fall back to the primary while
          there’s still time.
        </p>
        <h3>Why a timer is a guess</h3>
        <p>
          Sleeping for 100 ms works when replay takes 80 ms. At 360 ms, you pay for the pause and
          still get the old address. A marker tests what the database has applied. A timer only
          tests how long you’ve been waiting.
        </p>
      </>
    ),
    change: 'A colleague’s device',
    question:
      'You approved a shipment at v42. Someone else revoked it at v43 before your colleague opened the record. Would passing your v42 marker be enough to check the latest decision?',
    hint: 'What can a copy at version 42 legitimately return?',
    reasoning: (
      <p>
        A replica at v42 satisfies your marker and still shows approval. For this single record I’d
        require a linearizable read, which must reflect writes completed before the read began. If
        the decision triggers dispatch, also guard the dispatch itself against a later revocation.
      </p>
    ),
    takeaway:
      'Specify who needs to see which write. A session marker gives that reader a floor, and waiting for it has a cost.',
  },
  '05.11': {
    Lab: Retries,
    opening: (
      <>
        <p>
          The database slows for a few seconds. The traffic graph at the gateway stays flat.
          Downstream, the database is still fielding extra calls long after the first requests timed
          out.
        </p>
        <p>
          Three teams each made a reasonable choice. The gateway retries the service. The service
          retries the worker. The worker retries the database. Each allows{' '}
          <strong>three attempts</strong>, counting the first call.
        </p>
        <p>
          Assume every call times out, each layer uses its full allowance, and no deadline stops the
          work. How much work can one request create?
        </p>
      </>
    ),
    invitation:
      'Trace one request through all three layers. Then let just one layer retry and compare the load reaching the database.',
    trade: (
      <>
        <h2>Every attempt starts a new allowance</h2>
        <p>
          From the gateway’s point of view, it made three calls. Each time, the service got a fresh
          chance to try the worker three times. That’s nine worker calls. Each of those can try the
          database three times. One incoming request can generate 27 database attempts.
        </p>
        <p>
          This is <strong>retry amplification</strong>. The tree shows a worst-case count. It
          doesn’t say all the calls run simultaneously. A successful response or a deadline can cut
          off entire branches.
        </p>
        <h3>When resilience feeds the outage</h3>
        <p>
          A slow database leaves requests waiting. Some callers give up and launch another attempt
          while earlier work is still running. That work competes with new requests, which makes the
          next timeout more likely.
        </p>
        <p>
          I’d let one layer own retries for a cheap read that can safely repeat. A gateway with
          three attempts and two inner layers with one each gives the database at most three calls.
          The trade-off is that an outer retry repeats the whole chain, including work that already
          succeeded.
        </p>
        <h3>Give up while it still matters</h3>
        <p>
          Pass the caller’s deadline down the chain. Skip an attempt that can’t finish in the time
          left. Space retries farther apart and add a random delay so callers spread out. A shared
          limit on retries across requests caps the extra traffic even when every caller struggles.
        </p>
      </>
    ),
    change: 'The overnight import',
    question:
      'A batch job keeps receiving a validation error because an invoice has no currency. Should the worker back off and try again with a random delay?',
    hint: 'What might be different on the next attempt?',
    reasoning: (
      <p>
        The same input will fail the same check. I’d set that record aside, capture the validation
        message and process the other invoices. Retry it once the currency is fixed. Backoff helps
        when the condition can clear on its own.
      </p>
    ),
    takeaway:
      'Count attempts all the way to the constrained resource. Give retries one owner, a deadline and a reason to expect a different result.',
  },
}
