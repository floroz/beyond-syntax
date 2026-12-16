# Reliability and Production Engineering

At 08:30 the desk has a line of customers. Your service is answering every request. The clerk says nobody is getting a room. Start with what each caller actually received. By the end of the shift you'll have to tell the clerk which promises still hold after a failed release.

A **receipt** means the desk owes a decision. A **confirmation** grants exclusive use of a room from the start up to, but excluding, the end. Two active confirmations for the same room may meet at 11:00 but must never overlap. Cancellation takes effect at commit. A refund may settle later. Each fictional shift supplies its own traffic, deadlines and failure conditions.

## Operate a small service

1. [Service levels and monitoring](service-levels.md) · Count decisions for everyone who asked, including people who never reached a worker.
2. [Paging and incident response](paging.md) · Decide which interruptions can still save a customer deadline.
3. [Observability and diagnosis](diagnosis.md) · Trace a vanished cancellation to the answer the clerk actually saw.
4. [Failure isolation and circuit breakers](failure-isolation.md) · Keep list requests moving through a payment outage and a shaky recovery.

## Change the running service

5. [Staged deployment](staged-deployment.md) · Find out whether a small release exercised the changed work.
6. [Live migration](live-migration.md) · Calculate when a copy can catch up and find a gap after a restart.
7. [Cutover](cutover.md) · Allow time to fail the final test and return, even with an old job waiting to wake up.
8. [Rollback](rollback.md) · Try yesterday's refund code on today's partial payments.

## Recover the service and its promises

9. [Failover and redundancy](failover.md) · Decide when a surviving copy can take new bookings.
10. [Disaster recovery](disaster-recovery.md) · Recover a deleted floor plan without reviving an old access grant.
11. [Reconciliation](reconciliation.md) · Find the passengers at risk and account for a missing payment reply.

**[The desk opens in eight minutes. Which bookings can you honor?](../reopening.md)** Bring the decisions together in one morning incident. Give the clerk an answer now and name the evidence that would change it.

[← Distributed Systems](../distributed/README.md) · [All six disciplines](../README.md) · [Closing incident →](../reopening.md)
