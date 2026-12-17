# Software Architecture and Design · Transfer review

Editorial judgments and proposed checks for practicing engineers. The cases are illustrative. No human learner results are claimed.

The introduction now names the caller’s hidden assumption about deleting a draft. The provider change turns it into a test that can be run after acceptance.

## API contracts

A response type alone cannot authorize a promise. Start at the caller’s next action and trace the guarantee back to the record that controls it. Keep the case timeline, route choice and lost-reply lookup because they expose different outcomes behind identical timeouts. Replace the separate timing target with a test of a stronger contract.

**Transfer check.** Two buyers see the same seat available. What must checkout obtain before charging? Look for an exclusive reservation that covers payment, a way to resolve uncertainty and the cost of holding inventory.

## Module boundaries and coupling

Finding the gap between two shifts tested time arithmetic. Start with a missed policy edit, show the duplicated comparison and trace the new `checkBreaks` result into two callers. The illustration follows the same 17-minute gap through two designs. In the exercise, undo an edit, change which shifts must be checked and try a form-only requirement. Watch which callers miss the rule or inherit a bug. A single shared number is a reasonable choice while only the threshold changes.

**Transfer check.** A website and a nightly export both hide private records. The website starts showing a request-access link. Which edits belong together? Look for a common visibility decision, a website-only response and a reason to test each caller when the rule changes.

## Library compatibility

The ledger already let readers edit recovery policy, but it fixed the upgraded version. Switching releases with the same failure and handler order isolates the compatibility change. Keep the first-match illustration and Python caller. Shorten the decoder detour to the input that would hide the regression.

**Transfer check.** A new configuration library silently supplies zero where the old one rejected a missing timeout. Look for an omitted-setting test through the actual client, the consequence of waiting indefinitely and a decision about failing startup.

## Asynchronous handoffs

Delaying a worker alone could make the lesson look like a timing exercise. Choose when to reply and read the browser’s actual message alongside both clocks. Keep the outbox sequence and optional expiry control because a durable obligation and a safe retry need separate guarantees.

**Transfer check.** Can a password reset queue both session revocation and email? Ask what must already hold when the screen claims other devices are signed out and which work a restart must recover.

## Process and service boundaries

Trace a fatal exit and a release separately. The process outlines already reveal which saves survive. The deployment switch changes the backlog without changing process count. Keep the saved jobs as a concrete rollback test and add a failure that neither split fixes on its own.

**Transfer check.** A report exhausts checkout’s database connections. Ask what separate deployment would change, how to reserve capacity for checkout and which work might now finish later.
