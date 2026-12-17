# Reliability and Production Engineering

**25% of editorial effort.** Keep this discipline last. Design establishes what a confirmation promises. Operating the service through a bad release requires knowing which workers can still act, which writes survived, how much load a fallback can take and what a missing payment reply leaves uncertain. Introduce service targets with the first contract and revisit them here under live traffic.

**Minimum entry.** Trace one reservation from request to commit and reply. Explain how work can outlive a timeout, why a read might be stale and where requests wait under load.

## Topic progression

The reservation service is fictional. Coverage rates the [reviewed evidence](../../../research/review/README.md#decision-record) for each decision. The order follows what an operator needs to know. Containment can begin while diagnosis continues.

### Service levels and monitoring

Decide what counts toward a service level objective. A fast receipt can hide a missing confirmation. Track the share of eligible requests answered correctly and on time, including refusals in the denominator. Keep the prohibition on double booking independent of any allowance for late replies.

**Partial.** [Demand measured from due time](../../../research/knowledge/capacity.md#reconstruct-the-demand-before-sizing-the-cure) and [monitoring guidance](../../../research/investigations/comparison/operations.md#capacity) support the measure. Choosing the target and window needs evidence of when waiting customers abandon or repeat requests.

### Alerting and incident response

Once lateness is visible, decide when to page someone, investigate during working hours or wait for a burst to pass. Which action could still prevent missed confirmations?

**Gap · highest priority.** [Slack lost its usual alerts](../../../research/investigations/capacity.md#a-decision-with-incomplete-information). That leaves routine paging policy open. Compare alerts on worker saturation and late confirmations against independently recorded outcomes on a small service. Include quiet periods, harmless bursts and sustained stalls. Count needless pages, missed incidents and time left to intervene.

### Observability and diagnosis

An alert leaves the cause open. To choose a remedy for a vanished cancellation, connect the request log and trace to the returned revision, cache fill, answering database and snapshot. Decide whether to bypass the cache, renew the snapshot or wait for replay.

**Supported.** [Three competing histories](../../../research/review/placement.md#read-consistency--three-histories-and-a-failed-remedy) establish which observations discriminate. Attributing a real incident requires those records from the original read. A later healthy read fits all three.

### Failure isolation, circuit breakers and graceful degradation

While payments stall, decide which calls to stop and whether existing reservations can still be viewed. A breaker that opens after failures can react too late to protect shared workers. Limit concurrent calls where they occupy capacity. Keep accepted payments under review.

**Partial.** [Worker exhaustion](../../../research/investigations/placement.md#isolation-can-justify-a-split-on-an-idle-fleet) supports isolation. Compare a limit alone with a breaker that admits trial calls during recovery. Measure useful reads, refused payments and renewed overload as traffic returns.

### Staged deployments

Use the same signals to decide whether to expand or halt a release. A quiet canary tells little if nobody ran the changed refund path or both versions share the overloaded database.

**Partial.** [Exposure checks](../../../research/investigations/migration.md#prove-who-can-still-act) and [rollout limits](../../../research/review/observation.md#measurement--keep-the-warning-condition-the-rollout) identify blind spots. Compare staged and direct deployment under sparse traffic, including delayed jobs, time to halt and affected customers.

### Migrations and rollback

Halting expansion leaves new state behind. Decide whether to resume an interrupted move, return to old code or repair forward. After a refund of 30 on 100, a release that still offers 100 is unsafe even on a current copy.

**Supported.** [The rollback review](../../../research/review/histories.md#migration) separates stale data from incompatible behavior. A live decision needs the actual fallback’s handling of fresh requests and retries, proof that old jobs cannot commit and time to reopen after a failed cutover.

### Redundancy and failover

An unplanned outage can interrupt the handoff. Decide whether to promote a standby, offer verified reads or freeze affected operations. If two sites confirmed the last place, preserve both claims and reopen only inventory shown to be independent.

**Supported.** [Reopening criteria](../../../research/investigations/recovery.md#what-can-reopen-while-the-dispute-remains) require the surviving history, exclusive authority, remaining redundancy and measured serving capacity. A [controller majority](../../../research/review/histories.md#recovery) alone establishes none of these.

### Disaster recovery and reconciliation

When every replica copied a deletion, choose a recovery point and decide how much to restore. Recovering a [document beside production](../../../research/investigations/recovery.md#can-this-backup-repair-this-unit) can preserve a later access withdrawal. A restored booking database still leaves payments to reconcile.

**Supported.** [Recovery and replay](../../../research/review/histories.md#recovery) separate time to usable service, recoverable changes and outstanding effects. Verify all three in a timed restore under live demand with partner receipts and expiry deadlines.

## Operating the whole service

Defend what can stay open, what must stop and what evidence permits reopening. Account for each disputed confirmation and refund, naming who can resolve it and by when. Defer vendor configuration, on-call organization and multi-region topology surveys until they change one of those decisions.

[← Distributed Systems](distributed.md) · [All six disciplines](README.md)
