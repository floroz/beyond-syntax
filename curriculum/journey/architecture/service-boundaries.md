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

The test ran identical process code for B and C. Their release policies are hypothetical. The longer list is good news here. It contains the copy owed for a booking the desk managed to accept. Splitting the process protected that booking. Independent releases added no further protection against this fault.

Now keep every process alive and deny access to the shared database. In the test an exclusive lock and a zero wait budget made both a mail read and a booking attempt fail in every plan. A booking needs that store even when the mailer is healthy. If the real incident involves mail jobs monopolizing database connections, test a limit on mail connections before assuming another release will help.

## Try shipping a repair

Booking releases are frozen for a day. A mail transport patch changes no stored data, mail identifier or message body. In C the team can release just the mailer. In B the team still maintains one release, even if it restarts the two roles at different times. I'd start with B for this desk. The desk stays open during a mailer crash, at the cost of supervising another process. C adds a second release to test, monitor and, when needed, reverse.

Now the booking team wants to replace a recipient field with a list. Can C ship either half first?

An old reader may fail on new rows. A new reader that understands only lists may fail on yesterday's backlog. First deploy a reader that understands both forms. Then switch the writer. Keep the old format readable until old rows are gone and no supported rollback can write more. Once the first list is stored, rolling the reader back to the original version is unsafe. Even a single coordinated release must account for pending records.

I'd move to C if compatible mail fixes routinely wait for a desk release and the delay matters. If nearly every change still needs both teams and both releases, try combining the releases again. Retain the process separation as long as a mail crash can still close the desk.

*Evidence.* The desk's priorities and release history are invented. The [process and store tests](../../../research/extensions/architecture.md#separate-deployment) check failure behavior. Release costs are judgments. [Shared resource failures](../../../research/knowledge/sharding.md#a-spare-fleet-can-still-need-isolation) extend the question to workers and connections.

[Software Architecture and Design](README.md) · [Next, can the desk answer while a request waits? →](../concurrency/README.md)
