# Staged deployment · Did the canary run a refund?

A new worker processes partial refunds. You send one of every ten customers through it as a **canary**, a small initial release that lets you observe failures before expanding. Three minutes later the new version has handled three customers. No errors. The desk wants the release everywhere.

Ten different customers arrive each minute, numbered 1 through 10 in arrival order. The canary gets customer 1. Minutes start at 0. So far only customer 10 in minute 1 has asked for a partial refund. The old worker handled it.

**At minute 3, would you expand or hold for a relevant result?** After you choose, score both choices against a direct release at minute 0. The only other partial refunds come from customer 10 in minutes 4, 5 and 8. Every partial refund fails on the new version and succeeds on the old one. A failure is visible at the end of its minute. Detection freezes expansion immediately. Stopping the new version takes one additional full minute. Count affected customers under each policy.

## Walk the rare path

A direct release fails for customer 10 in minute 1. The new version still serves minute 2, then stops. **One customer** is affected.

The canary handles no partial refunds before expansion. Customer 10 in minute 1 is protected by the old version. Once everyone switches, the new worker mishandles refunds in minutes 4 and 5. **Two customers** are affected.

I'd hold expansion. Keeping the same sample indefinitely exposes nobody to this defect and teaches you nothing about refunds. The selection rule always misses customer 10. Run a known partial refund against an isolated provider first. Check the amount, the durable record and the result of a repeated job. For a live stage, identify eligible operations explicitly and limit exposure among them. Stop on any wrong amount. Keep an owner for any customer already affected.

Change the defect so it affects *every* customer immediately. Direct release now exposes 20 people across minutes 0 and 1. The canary exposes two. A small stage buys protection when the changed path runs soon enough to stop expansion.

## The request succeeds and the job fails later

Try a second release. Every new-version request creates a job that fails four minutes later. Once queued, a job survives a deployment halt. When does the first signal arrive? How many customers have work in danger by the time you stop?

The first failure appears at the end of minute 4. Intake stops at the start of minute 6. Direct deployment queues **60** affected jobs. Expansion at minute 3 queues three single jobs followed by three batches of ten, **33** in all. Holding the canary through the first result and through the halt limits that to **six**. At the halt, only the jobs from minutes 0 and 1 have run. If you can quarantine the other 31 staged jobs immediately, only two customers have experienced the failure so far. The other 31 are still owed an outcome. Preserve operation identities and check which sends have escaped before repairing the jobs.

## Before the next expansion

Record how many eligible requests were assigned, actually reached the version, ran the altered branch, finished their delayed work and produced verified customer outcomes. Compare the old version over the same period. Staging also costs time. A working fix would reach 27 fewer customers in those first three minutes. Watch the whole desk too. Both versions can slow down together when they share an overloaded database.

Now suppose the new receipt format breaks only an old checker. Mixing versions creates the failure. A single coordinated switch could avoid it only if no surviving consumer or delayed job needs the old format. Preparing compatible readers first lets you keep the small stage without depending on that assumption.

*Evidence.* The [release simulation](../../../research/extensions/reliability.md#staged-deployment) uses invented schedules and deterministic faults. [Exposure checks](../../../research/investigations/migration.md#prove-who-can-still-act) and the [rollout review](../../../research/review/observation.md#measurement--keep-the-warning-condition-the-rollout) explain why three successful requests cannot certify the next group.

[Reliability](README.md) · [Next, copy a store while the desk is open →](live-migration.md)
