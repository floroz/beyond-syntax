# Architecture · What survives a change?

16 December 2026 · [Review index](README.md) · [Investigation and runnable checks](../architecture.md) · [Five lessons and route](../../../curriculum/journey/architecture/README.md)

## Findings and changes

- **Contract.** The desk owes a decision. The receipt itself claims no room. A missing reply can hide a committed reservation. Establish the lookup reference before submission. With 98 timely decisions, 100 fast receipts still miss a 99-in-100 target. Conversely, timely overlapping confirmations fail exclusivity.
- **Module.** Sharing the rule remedies divergent new approvals. It cannot give an existing 11:00 departure and 11:00 arrival fifteen minutes of separation. Added that rollout decision and a legitimate use of a list for preview.
- **Library.** The handler order stayed fixed. The selected handler changed. Added the unset-encoding counterexample and the risk that repeating a successful booking yields a conflict with itself. No historical retry incident is claimed.
- **Handoff.** Added the other crash point and the expiry decision. Fixed an unclosed code block hiding the restart recipe. An earlier reply proves neither acceptance nor more throughput.
- **Deployment.** Added a [running replacement and mixed-format rehearsal](../architecture.md#replacing-a-running-mailer). The joint policy blocked one patch during a simulated freeze and replaced two processes afterward. The independent policy replaced only the mailer during the freeze. Both drained A and B. Reverting the writer left one list among two single addresses. Old-only, new-only and dual readers failed on one, two and zero rows respectively.

## Independent checks

On CPython 3.9.6 and SQLite 3.54.0, reran the four module variants, lock and exit cases, 20 restarts and the new rehearsal. Desk-only cleanup left three wrong web approvals. The exclusive lock blocked both operations in all three arrangements. Both two-process variants admitted B after mail exited. The same one pending row survived before and after acceptance in every restart trial. Direct and deferred median A replies were 55.36 and 0.58 ms with an imposed 50 ms delay. These were serial sends to an indefinitely deduplicating stub.

For each pair of positive intervals with integer endpoints 0 through 20, independently intersected occupied minute sets, adding cleanup after each visit. All 44,100 ordered pairs agreed with the two inequalities at each gap. Zero and fifteen minutes gave 29,470 and 44,030 conflicts. This deliberately tiny domain says nothing about workload frequency.

## Primary passages rechecked on 16 December 2026

- Microsoft [Set-CalendarProcessing](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/set-calendarprocessing?view=exchange-ps), examples 3–4, distinguishes automatic booking from delegate approval. Shopify [Under Deconstruction](https://shopify.engineering/shopify-monolith), “Balance Encapsulation With A Simple Dependency Graph,” describes extra edits behind public interfaces. Neither prices the desk's changes.
- Requests [2.26.0](https://raw.githubusercontent.com/psf/requests/v2.26.0/requests/models.py) and [2.27.0](https://raw.githubusercontent.com/psf/requests/v2.27.0/requests/models.py), both branches of `Response.json`, and [2.27.0 exceptions](https://raw.githubusercontent.com/psf/requests/v2.27.0/requests/exceptions.py), `InvalidJSONError` and `JSONDecodeError`. Only the text path gained translation here. Compared against the [existing released-package run](../../review/interfaces.md#results-from-released-packages) without reinstalling wheels.
- Rails [Active Job Basics](https://guides.rubyonrails.org/active_job_basics.html), §6.6, ties atomicity to queue configuration. Resend [keys](https://resend.com/docs/dashboard/emails/idempotency-keys), “How it works” and 409 cases, and [events](https://resend.com/docs/webhooks/event-types), `email.sent` and `email.delivered`, distinguish 24-hour repeat protection from delivery. [RFC 1047](https://www.rfc-editor.org/rfc/rfc1047.html), “Description of the Problem,” documents ambiguous SMTP outcomes. No live mail was attempted.
- Segment [Goodbye Microservices](https://www.twilio.com/en-us/blog/developers/best-practices/goodbye-microservices), “Trade Offs,” describes shared crash exposure. AWS [Ensuring rollback safety](https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/), two-phase deployment and precautions, requires every reader to be ready before new writes. Neither establishes local release economics.

**Register recommendation.** Keep separate deployment partial. Replace the missing-rehearsal note with the observed replacement counts. The controller imposes the freeze, and the 240 extra pending messages and 12 hours of catch-up follow from assumed rates. Obtain actual blocked fixes, release exceptions, staffing costs and customer deadlines before pricing a split. No production pipeline, outage duration, concurrent senders or real rollback of a mail transport was tested.
