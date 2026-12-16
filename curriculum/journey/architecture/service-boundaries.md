# Service boundaries · Does a crashing mailer need its own service?

Twice this month, a bug in the mail transport library has taken the booking desk offline. A crash ends the entire process running that library. Bookings must continue while the mailer is down. The team would also like to ship mail fixes without scheduling a desk release.

Every booking already saves the room and a pending email copy in one transaction. A worker sends the copy later. Keep that handoff, the shared database and the number of booking processes fixed. There's one booking process and no standby.

## Decide how far to split

A **process** is a running instance of a program. A **deployment** determines which code you can release or roll back together. The same release can start two processes in different roles.

| Plan | Where mail runs | What ships together |
|---|---|---|
| A | Inside the booking process | One application |
| B | In its own process | One application, started in two roles |
| C | In its own process | Booking and mail each have a release |

Pick the smallest change that keeps the desk open during a mailer crash. Then decide whether you'd go further for a team that has made just one mail-only fix this year. Write down what you'd expect to find on restart if Ana's email was pending before the crash and Ben tried to book during it.

## Read the pending mail

In a controlled test, the process running mail exited before dispatching Ana's message. The booking attempt came before restart, with the database available.

| Plan | Could Ben book? | Pending mail after restart |
|---|---|---|
| A | No booking process was left to answer | Ana only |
| B | Yes | Ana and Ben |
| C | Yes | Ana and Ben |

The crash test ran identical process code for B and C. The longer list is good news here. It contains the copy owed for a booking the desk managed to accept. Splitting the process protected that booking. Independent releases added no further protection against this fault.

Now keep every process alive and deny access to the shared database. In the test an exclusive lock and a zero wait budget made both a mail read and a booking attempt fail in every plan. A booking needs that store even when the mailer is healthy. If the real incident involves mail jobs monopolizing database connections, test a limit on mail connections before assuming another release will help.

## Try shipping a repair

I'd start with B for one infrequent, low-cost fix. Budget for supervising another process and limiting its database connections. C also needs someone to track which versions are running together and test how to reverse each update.

Now suppose the mailer rejects every send. Booking releases are frozen for a day. The repair preserves every pending message and identifier. In a local rehearsal, B’s joint release had to wait, then replaced both processes. C replaced just the mailer while the original desk kept running. One build can give you C’s benefit if you’re allowed to run its two roles at different versions.

Would one such fix a year still be cheap? At ten new bookings an hour, waiting a day adds 240 pending emails. If the repaired worker sends 30 an hour while ten more arrive, the extra backlog takes **12 hours** to clear. These are assumed rates. If customers need their copy today, even one freeze could justify independent releases or an emergency exception.

Now the booking team wants to replace a recipient field with a list. Can C ship either half first?

Try three pending rows. Ana’s has a single address, Ben’s a list, and Cleo’s a single address after the writer rolls back. The original mailer misses Ben. A list-only mailer misses Ana and Cleo. First deploy a reader that understands both forms. Verify every worker has it. Then switch the writer. Keep the exact outgoing message unchanged on retries. Keep the old format readable until old rows are gone and no supported rollback can write more. Once the first list is stored, rolling the reader back to the original version is unsafe. Even a single coordinated release must account for pending records.

I'd move to C if compatible mail fixes routinely wait for a desk release and the delay matters. If nearly every change still needs both teams and both releases, try combining the releases again. Retain the process separation as long as a mail crash can still close the desk.

*Evidence.* The desk's priorities and release history are invented. The [process and store tests](../../../research/extensions/architecture.md#separate-deployment) check failure behavior. The [release rehearsal](../../../research/extensions/architecture.md#replacing-a-running-mailer) tests replacement and row compatibility under imposed policies. It measures no production costs. [Shared resource failures](../../../research/knowledge/sharding.md#a-spare-fleet-can-still-need-isolation) extend the question to workers and connections.

[Software Architecture and Design](README.md) · [Next, can the desk answer while a request waits? →](../concurrency/README.md)
