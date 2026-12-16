# Which changes travel with the booking?

16 December 2026 · [Evidence register](README.md) · [Earlier investigation of competing claims](../investigations/conflicts.md)

A clerk and a self-service customer can use one conflict rule even if their screens differ. An email can go out after the reply even when the mailer runs inside the booking application. And a mailer that survives a booking release can still stop when the reservation database stalls. The comparisons below change one of those conditions at a time.

## Module boundaries

**Reported problem.** At Shopify, adding public entry points sometimes spread a dependency across more files. Even after decoupling work, small changes still crossed components. The same team found explicit ownership useful for routing exceptions [Shopify]. Which decision actually moved behind the interface?

**Local comparison.** Both routes receive one proposed interval in a single room. A forwarding function returns the existing intervals. In the first design the clerk and self-service handlers each decide whether the request fits. In the second, both call one decision function and get a Boolean. Only the clerk formats that result. The forwarding function stays in both. Each trial starts from the same existing booking, 10:00–11:00. No writes race in this comparison. In a live system the definitive check and claim still need [protection against competitors](../investigations/conflicts.md).

One change imposes 15 minutes of cleanup after every reservation, including one proposed **before** an existing reservation. For each existing interval `[a,b)`, a request `[s,e)` fits if `e + 15 ≤ a` or `b + 15 ≤ s`. The original checks used zero. A second, independent change replaces the clerk's success label “Booked” with “Reserved”.

| Start of a 30-minute request | Original result | With cleanup | Why |
|---|---|---|---|
| 09:15 | Fits | Fits | Cleanup ends exactly at 10:00 |
| 09:16 | Fits | Conflict | Cleanup ends at 10:01 |
| 10:45 | Conflict | Conflict | Occupied already |
| 11:00 and 11:14 | Fit | Conflict | Cleanup lasts until 11:15 |
| 11:15 | Fits | Fits | First legal start after the booking |

**Observed in the [local checks](#reproduction).** Each variant ran six examples through each route and one display assertion. Both passed the original 13 checks. Against the revised cleanup expectations both initially failed six assertions. Updating only the clerk predicate in the forwarding design left three wrong approvals on self-service. Updating both predicates or updating the single shared predicate passed all 13 revised checks. Against the separate label requirement the sole initial failure was the display assertion in each design. Editing the display function alone fixed it.

| Independent edit | Forwarding with caller decisions | Shared decision | Test edits in either design |
|---|---|---|---|
| Cleanup | Change both comparisons in each of `desk` and `web` | Change both comparisons in `reserve`. Neither route changes | Change three entries in one expected vector used by both routes. Rerun both routes |
| Clerk wording | Change `display` | Change `display` | Change one expected string. The six booking expectations stay fixed |

**Interpretation.** These counts come from the function bodies and deliberately shared test data. Sharing test data already reduced the number of test edits for the duplicated implementation. Neither the file count nor elapsed engineering effort was measured. Two copies of a rule can drift even behind an interface. A shared constant alone would handle a numeric revision in this example too, but would leave both callers responsible for applying cleanup on the correct side. If the clerk can legitimately request an override, surface that authority separately. If self-service offers an estimate and the desk alone commits, their promises may justify different checks. A shared decision has no advantage for this local display change. Extending existing reservations also requires a migration check. A 10:00–11:00 booking followed by an 11:00–12:00 booking leaves no cleanup gap. A guard on new writes alone cannot resolve those two prior commitments.

## Direct or deferred mail

**Fixed promise.** On success a reservation exists. The application owes a confirmation email and will retain the obligation until it records provider acceptance or flags it for investigation. A flagged case remains unresolved. Success says nothing about inbox arrival. Resend distinguishes API success from acceptance at the receiving mail server [Events]. A requirement for the provider's message ID in the booking reply would change the comparison.

**Mechanism.** Commit the reservation and an outstanding row together. Save one confirmation key per reservation and an immutable request body. Keep the network call outside that transaction. Direct sending attempts the call on the booking request before replying. Deferred sending replies on commit and lets a worker make the first attempt. Either way a recovery scan must find abandoned rows. Assume one sender at a time per row and a separate lookup by stable booking ID for a caller who missed the reply. The scan does not depend on that caller retrying.

Rails offers both modes. Its in-memory queue can lose work on exit, and its documented same-transaction option depends on how the queue is connected [Rails]. Deferring enqueue until commit avoids acting on a rollback. A crash between commit and enqueue can still strand a booking if nothing records the duty in the commit. Conversely, a direct call after commit can be interrupted before its first instruction.

**Worked trace, milliseconds.** These are chosen inputs, with no network benchmark. Two valid bookings arrive 200 ms apart. Commit takes 10 ms and each provider request takes 100 ms. Pickup is immediate. Ignore the duration of local completion writes and reply transmission, while preserving their order. Stop the entire application, including any sender, just after the second acceptance and before local recording. The store and provider survive.

| Time | Event | Direct reply | Deferred reply | Outstanding rows in either design | Distinct provider acceptances |
|---:|---|---|---|---|---:|
| 0 | A arrives | Waiting | Waiting | None | 0 |
| 10 | A commits, sending starts | Waiting | A after 10 ms | A | 0 |
| 110 | A accepted and recorded | A after 110 ms | Already replied | None | 1 |
| 200 | B arrives | Waiting | Waiting | None | 1 |
| 210 | B commits, sending starts | Waiting | B after 10 ms | B | 1 |
| 310 | B accepted, process stops | B gets no reply | Already replied | B | 2 |
| 500 | Restart and repeat B with the same key and payload | Original connection lost | Already replied | B | 2 |
| 600 | Provider returns prior ID, local completion saved | Lookup can confirm B | Already replied | None | 2 |

The outstanding count is committed obligations minus locally resolved ones. At 310 ms it is **one**, although the provider has accepted both. Stop instead at 211 ms before the provider receives B and discard that in-flight attempt. The same local row now corresponds to only one acceptance overall. Retrying creates B's first acceptance. The remote difference cannot be recovered from the count. The retry result assumes Resend's documented 24-hour key retention and a completed first attempt where applicable [Keys]. A concurrent attempt may require waiting. A changed body can be rejected. Outside the window, investigate an ambiguous result before sending again if a duplicate is unacceptable.

**Choice under these assumptions.** The worker saves 100 ms of successful reply time for A. It makes no earlier delivery possible in this trace. With a 400 ms pickup delay, A would still get a reply at 10 ms while provider acceptance moves to 510 ms. A fast provider and infrequent sends can favor a bounded direct attempt that avoids regular queue pickup delay. On a timeout return the recorded booking status and keep the unresolved row. Deferred work is attractive when waiting consumes the caller's deadline or scarce request slots. It gives operators responsibility for ordinary pickup capacity, oldest outstanding age and catching up after downtime. Both designs require recovery, a limit on retries and someone to handle unresolved cases. No production arrival rates, delivery deadlines or failure frequencies were measured.

### Restart check

**Observed locally, 16 December 2026.** A [paired process test](#mail-restart-probe) changes the timings above to test the ordering independently. A child commits a booking and pending mail together. A second SQLite file stands in for a provider that remembers every key. An imposed 50 ms wait precedes each acceptance. Both designs send from the same process, either before replying or just afterward. The controller measures the first booking from dispatch to receipt of the reply on a local pipe. Process startup is excluded. Ten runs of each design on CPython 3.9.6 with SQLite 3.54.0 gave median reply times of **55.13 ms direct** (52.27–57.08) and **0.50 ms deferred** (0.43–0.74). The imposed wait explains the direction. These times supply no estimate of real provider or queue latency.

On the second booking B, the child exits either immediately before sending or immediately after the provider commits, before clearing the pending row. Run each cut five times per design. B's reply reached the controller in every deferred run and no direct run. A fresh process always found two bookings and one pending mail, with one provider acceptance before the send or two after it. Replaying B once left two acceptances and zero pending rows in all 20 runs. Both files survived process exit. This test assumes an immutable message per ID, serial dispatch and indefinite duplicate suppression. It does not cover a machine crash, key expiry, pickup under load or lost inbox delivery.

## Separate deployment

**What changed in practice?** Segment initially saw retries for one slow destination delay healthy destinations. Per-destination queues and services isolated that backlog. With over 140 services, shared changes and load spikes in lightly used destinations became expensive to manage. The team later consolidated destination handling, reporting simpler rollouts and fewer pages for those spikes. It also acknowledged that a defect could now crash processing for unrelated destinations [Segment]. The team changed routing, test traffic, dependencies and repository layout as well. This history supports reasons to reconsider a split. It cannot price a second process for one small application.

**Hold the work fixed.** Keep one booking instance, one modest deferred mailer, one store, one pending row per successful booking and the same provider. No synchronous call to a new service is added. No extra worker capacity, database replica or booking failover is introduced. Consider three arrangements.

| Arrangement | Operating system processes | Release policy assumed |
|---|---:|---|
| Embedded | 1 | Ship booking and mail together |
| Two processes, joint release | 2 | One build, roll both roles together. Restart either after a crash |
| Separate releases | 2 | Roll either role without replacing the other, subject to data compatibility |

**Observed process and store behavior.** The [probe](#reproduction) uses CPython subprocesses and a temporary SQLite database. It represents the handoff with booking and pending IDs only. A commits. An independent connection takes an exclusive lock. Give both the next booking B and the pending read a zero wait budget. Release the lock, verify A is readable, then make the process handling mail exit with status 17 after finding a pending row. Attempt B again before replacing the failed process. Read pending IDs after restart. No email leaves the test.

| Arrangement | B and pending read during lock | B while mail process absent | Pending on restart |
|---|---|---|---|
| Embedded | Both reported locked | No process to take B | A |
| Two processes, joint release | Both reported locked | Committed | A, B |
| Separate releases | Both reported locked | Committed | A, B |

The last two runs deliberately execute identical process code. The extra pending row means a customer could book during the interruption. The process boundary sufficed for that benefit. An ordinary handled mail exception would leave even the embedded process alive. A host failure could remove both processes on one host. The exclusive lock models a store unavailable to both operations. With a longer wait budget the symptom could be delay. With a different locking mode or independent resources the read might still work. This run measures neither incident rates nor throughput.

### Replacing a running mailer

**Observed locally, 16 December 2026.** The [release rehearsal](#release-rehearsal) starts two CPython 3.9.6 processes over SQLite 3.54.0 in each trial. A remains pending because the first mail adapter rejects sends. Its replacement accepts them without changing the row. The controller enforces a booking release freeze for the first step, then lifts it. The joint policy requires replacing both roles for this patch. The independent policy permits either role to stay on the old version.

| Policy | First step | Desk replacements | Mail replacements | Final pending IDs |
|---|---|---:|---:|---|
| Joint | Patch blocked, A still pending | 1 after freeze | 1 after freeze | None |
| Independent | Patch permitted, original desk process retained | 0 | 1 during freeze | None |

Both desks saved B while mail was stopped, after any required desk restart. Both replacements cleared A then B. The harness imposes the policy and counts replacements. It never submits during a desk restart, measures outage time or handles a real provider request. A single build with roles that may stay on different versions can also get the independent result.

**Derived cost under stated assumptions.** Suppose the freeze has 24 hours left, mail is fully blocked, ten confirmations arrive per hour and no one intervenes. Ignoring replacement time, the joint wait adds 240 pending copies to A. If the repaired worker handles 30 per hour while arrivals stay at ten, those extra copies add 240 ÷ (30 − 10) = 12 hours to drain the queue. At ten sends per hour it never catches up. These are invented rates. If freezes allow emergency exceptions, the delay can disappear. Compare actual delay and customer impact against the ongoing work of checking a second version, testing rollback and keeping operators ready to restore it.

**Compatibility counterexample.** The rehearsal also decodes three saved messages, A written before a change, B during it and C after reverting the writer. Old-only code reads A and C, list-only code reads B, and a reader supporting both reads all three. This checks field presence for one recipient per message, without validating addresses, sending or proving identical provider requests.

Here the change replaces a stored `to` field with `recipients`. Old readers require `to`, new-only readers require `recipients`. A new writer strands the old reader. Replacing both at once still strands old pending rows for a new-only reader. First deploy readers accepting both forms while writing the old form, verify every consumer, then switch writers. Preserve the exact request on retries. Keep both readers' capabilities through backlog drain, replay and the rollback window. Rolling writers back leaves new-format rows behind, so a safe reader rollback still needs both formats. The ordering follows the protocol problem reported at Amazon [Rollout]. Separate deployments allow different dates while the data contract still constrains the order.

**Operating judgment.** For one modest sender, keep the common release if both roles routinely change together and share an owner. Give the worker its own process when an unhandled exit is a material booking risk. That adds a supervised process, resource limits and a database connection budget. An independent release also needs its own rollout and rollback decisions, version visibility and checks against still-live writers and rows. Pending-age monitoring and reconciliation belong to every variant. If the limiting incident is a shared-store stall, first identify the conflicting operations and how long they hold the store. Moving the executable alone left that failure intact.

Reintegrating the release while keeping two processes preserves the observed crash protection. Over a stated horizon, compare the cost of combining pipelines and the expected cost of delayed fixes or coupled rollbacks with the recurring maintenance and coordination actually removed. If those savings exceed both costs, consolidation can pay. Returning to one process additionally exposes bookings to fatal mail failures. Repeated independent urgent fixes, a separate access requirement or very different capacity needs can reverse the decision. Shopify reports such access and scaling reasons for particular splits [Shopify]. No evidence here prices migration, spare capacity, on-call work, lost bookings or delay for this application.

## Reading notes

All sources accessed **2026-12-16**. These are original notes on the named passages of public pages. No linked implementation, production log or external mail account was inspected. Except for the Rails extract, no redistribution permission was established and only links and notes are retained.

- **[Shopify]** Philip Müller, Shopify, [Under Deconstruction: The State of Shopify’s Monolith](https://shopify.engineering/shopify-monolith), 2020-09-16. Opening account of exception triage, “Balance Encapsulation With A Simple Dependency Graph,” diagram of a public interface around private code, “Balance Loose Coupling With High Cohesion,” first two paragraphs, and “What We’re Building Right Now,” storefront and card vault examples. Ownership routed errors even as interfaces preserved cycles. The team distinguished read-heavy storefront scaling from constraining sensitive data access. These are engineer observations and motives. No paired edit counts or controlled savings are given.
- **[Rails]** Ruby on Rails contributors, [Active Job Basics](https://guides.rubyonrails.org/active_job_basics.html), live guide discussing Rails 8, exact patch and date unspecified. §§2.2.1, 6 (paragraph about the in-memory adapter), 6.6 and 6.6.1. Deferred Action Mailer work is a job. Solid Queue can share an application transaction under the appropriate connection arrangement. The guide describes a separate database default and the rollback protection of enqueueing after commit. This does not establish recovery across the post-commit gap. Preserved unmodified excerpt from §6, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) per guide footer, “Rails provides an asynchronous in-process queuing backend, which keeps the jobs in memory.”
- **[Events]** Resend, [Event Types](https://resend.com/docs/webhooks/event-types), undated live documentation, “Email Events,” entries `email.sent`, `email.delivered` and `email.bounced`. Successful submission starts an attempt. Acceptance by the receiving server and permanent rejection have separate events. This contract does not demonstrate that a person saw the receipt.
- **[Keys]** Resend, [Idempotency Keys](https://resend.com/docs/dashboard/emails/idempotency-keys), undated live documentation, “How it works,” “How to use idempotency keys” and “Possible responses.” For the covered send endpoint an identical repeat within the 24-hour retention period can return the prior email ID. A changed payload and an in-progress request produce different 409 errors. This is a provider statement, with no measured behavior beyond retention and no protection for duplicate local bookings.
- **[Segment]** Alexandra Noonan, Segment, [Goodbye Microservices: From 100s of problem children to 1 superstar](https://www.twilio.com/en-us/blog/developers/best-practices/goodbye-microservices), 2018-07-10, article text from “Why Microservices worked” through “Trade Offs.” A shared retry backlog motivated separate queues. Operators later maintained many individually tuned services and divergent dependency versions. The consolidation introduced Centrifuge, standardized dependencies and replayed recorded HTTP traffic in tests. Noonan reports shared changes could ship once, while process crashes, reduced cache locality and dependency upgrades could affect more destinations. The destination tier remained distinct from ingestion. Multiple simultaneous changes and a very different scale preclude projecting a cost ratio.
- **[Rollout]** Sandeep Pokkunuri, AWS, [Ensuring rollback safety during deployments](https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/), 2019-12-05. “Two-phase deployment technique,” “Precautions with two-phase deployments” and “Verifying that a change is safe for rollback.” The XML/JSON example is hypothetical. The author separately recalls coordinating a DynamoDB protocol change and verifying every server before advancing. New writes can outlive reverted writers. Preparing readers and testing mixed versions protect specific transitions. The account gives no schedule or defect rate for this mailer.

## Reproduction

Ran the following checks with CPython 3.9.6 on Darwin arm64, SQLite 3.54.0, using standard input. The first block is the baseline. Each pair of routes prints failures against the original, cleanup and label expectations in that order. In separate runs replace both `+ 0` expressions with `+ 15` in (1) `desk` only and (2) all three predicates, then (3) change only the baseline display's returned success string to `Reserved`. Compare each edit with its corresponding expectation. The shared design binds both route entries directly to `reserve`. The name stands for the conflict decision alone.

```python
def forward(s, e):
    return [(600, 660)]

def desk(s, e):
    return all(e + 0 <= a or b + 0 <= s for a, b in forward(s, e))

def web(s, e):
    return all(e + 0 <= a or b + 0 <= s for a, b in forward(s, e))

def reserve(s, e):
    return all(e + 0 <= a or b + 0 <= s for a, b in forward(s, e))

def display(ok):
    return 'Booked' if ok else 'Conflict'

def check(routes, expected, word):
    failures = []
    for name, book in zip(('desk', 'web'), routes):
        for start, ok in zip((555, 556, 645, 660, 674, 675), expected):
            if book(start, start + 30) != ok:
                failures.append((name, start))
    if display(routes[0](675, 705)) != word:
        failures.append('label')
    return failures

for routes in ((desk, web), (reserve, reserve)):
    print(check(routes, (1, 1, 0, 1, 1, 1), 'Booked'))
    print(check(routes, (1, 0, 0, 0, 0, 1), 'Booked'))
    print(check(routes, (1, 1, 0, 1, 1, 1), 'Reserved'))
```

The second block starts new interpreters, forces the lock and exit in a fixed order and discards the temporary database after each run. Each process receives commands serially. The controller checks for a dead booking process before submitting B. The two-process cases use the same executable with role selection by command. The experiment covers loss of one process while the store survives.

```python
import os, sqlite3, subprocess, sys, tempfile
print(sys.version.split()[0], sqlite3.sqlite_version)
child = """
import os, sqlite3, sys
db = sqlite3.connect(sys.argv[1], timeout=0)
for cmd in sys.stdin:
    cmd = cmd.strip()
    try:
        if cmd == 'fatal':
            assert db.execute('select id from pending').fetchone()
            os._exit(17)
        if cmd == 'read':
            result = ''.join(r[0] for r in db.execute('select id from pending order by id'))
        else:
            with db:
                db.execute('insert into booked values (?)', (cmd,))
                db.execute('insert into pending values (?)', (cmd,))
            result = 'committed'
    except sqlite3.OperationalError as err:
        assert 'locked' in str(err)
        result = 'locked'
    print(result, flush=True)
"""
def start():
    return subprocess.Popen([sys.executable, '-B', '-c', child, path],
                            text=True, stdin=subprocess.PIPE, stdout=subprocess.PIPE)
def ask(p, cmd):
    if p.poll() is not None:
        return 'down'
    print(cmd, file=p.stdin, flush=True)
    return p.stdout.readline().strip()
def stop(p):
    p.stdin.close()
    assert p.wait() in (0, 17)
    p.stdout.close()

for mode in ('embedded', 'joint', 'separate'):
    with tempfile.TemporaryDirectory() as d:
        path = os.path.join(d, 'test.db')
        db = sqlite3.connect(path)
        db.executescript('create table booked(id text primary key);'
                         'create table pending(id text primary key);')
        app = start()
        mail = app if mode == 'embedded' else start()
        assert ask(app, 'A') == 'committed'
        db.execute('begin exclusive')
        print(mode, ask(app, 'B'), ask(mail, 'read'))
        db.rollback()
        assert ask(mail, 'read') == 'A'
        ask(mail, 'fatal')
        assert mail.wait() == 17
        print('during outage', ask(app, 'B'))
        stop(mail)
        mail = start()
        if mode == 'embedded':
            app = mail
        print('after restart', ask(mail, 'read'))
        for p in {app, mail}:
            stop(p)
        db.close()
```

### Mail restart probe

Run this independent block with assertions enabled in the same environment. Each run uses a fresh temporary directory. The controller checks both replies and exit status 17. On restart the first argument becomes the expected number of provider acceptances before recovery. The worker takes its next booking only when the previous send finishes, so this measures response order without increasing sender capacity.

```python
import os, sqlite3, statistics, subprocess, sys, tempfile, time
worker = """
import os, sqlite3, sys, time
mode, cut = sys.argv[1:]
desk = sqlite3.connect("desk")
provider = sqlite3.connect("provider")
def counts():
    return [db.execute("select count(*) from "+table).fetchone()[0]
            for db,table in [(desk,"booking"),(desk,"pending"),(provider,"accepted")]]
def send(key):
    if key=="B" and cut=="before": os._exit(17)
    time.sleep(.05)
    with provider:
        provider.execute("insert or ignore into accepted values (?)", (key,))
    if key=="B" and cut=="after": os._exit(17)
    with desk:
        desk.execute("delete from pending where id=?", (key,))
if cut=="restart":
    assert counts()==[2,1,int(mode)]
    for key, in desk.execute("select id from pending").fetchall(): send(key)
    assert counts()==[2,0,2]
    sys.exit(0)
desk.executescript("create table booking(id text primary key);"
                   "create table pending(id text primary key);")
provider.execute("create table accepted(id text primary key)")
for key in ("A","B"):
    print("ready", flush=True)
    assert input()==key
    with desk:
        desk.execute("insert into booking values (?)", (key,))
        desk.execute("insert into pending values (?)", (key,))
    if mode=="deferred": print(key,flush=True)
    send(key)
    if mode=="direct": print(key,flush=True)
"""
print(sys.version.split()[0],sqlite3.sqlite_version)
for mode in ("direct","deferred"):
    times=[]
    for cut in ("before","after")*5:
        with tempfile.TemporaryDirectory() as d:
            cmd=[sys.executable,"-B","-c",worker]
            with subprocess.Popen(cmd+[mode,cut],cwd=d,text=True,
                                  stdin=subprocess.PIPE,stdout=subprocess.PIPE) as p:
                for key in ("A","B"):
                    assert p.stdout.readline().strip()=="ready"
                    start=time.monotonic()
                    print(key,file=p.stdin,flush=True)
                    reply=p.stdout.readline().strip()
                    if key=="A": times.append((time.monotonic()-start)*1000)
                    assert reply==(key if key=="A" or mode=="deferred" else "")
                assert p.wait()==17
            subprocess.run(cmd+["1" if cut=="before" else "2","restart"],cwd=d,check=True)
    print(mode, min(times),statistics.median(times),max(times))
```

### Release rehearsal

Run with assertions enabled. Each process loads its role and version at startup. The transport fix changes a local adapter from rejecting every send to accepting one. Its reply stands in for provider acceptance. The second fixture runs three different reader bodies against the same saved rows. Neither fixture contacts a provider.

```python
import json, sqlite3, subprocess, sys, tempfile

role = """
import sqlite3, sys
db = sqlite3.connect("desk")
name, version = sys.argv[1:]
for line in sys.stdin:
    if name == "desk":
        with db:
            db.execute("insert into pending values (?)", (line.strip(),))
        result = "saved"
    else:
        key, = db.execute("select id from pending order by id limit 1").fetchone()
        result = "rejected"
        if version == "2":
            with db:
                db.execute("delete from pending where id=?", (key,))
            result = key
    print(result, flush=True)
"""
def start(name, version):
    return subprocess.Popen([sys.executable, "-B", "-c", role, name, version],
                            cwd=d, text=True, stdin=subprocess.PIPE, stdout=subprocess.PIPE)
def ask(p, key):
    print(key, file=p.stdin, flush=True)
    return p.stdout.readline().strip()
def stop(p):
    p.stdin.close()
    assert p.wait() == 0
    p.stdout.close()

for joint in (True, False):
    with tempfile.TemporaryDirectory() as d:
        db = sqlite3.connect(d + "/desk")
        db.execute("create table pending(id text primary key)")
        desk, mail = start("desk", "1"), start("mail", "1")
        original = desk.pid
        assert ask(desk, "A") == "saved" and ask(mail, "send") == "rejected"
        for frozen in (True, False):
            if frozen and joint:
                assert ask(mail, "send") == "rejected"
                assert db.execute("select * from pending").fetchall() == [("A",)]
                continue
            stop(mail)
            if joint:
                stop(desk)
                desk = start("desk", "2")
            assert ask(desk, "B") == "saved"
            mail = start("mail", "2")
            assert [ask(mail, "send") for _ in range(2)] == ["A", "B"]
            assert db.execute("select count(*) from pending").fetchone() == (0,)
            print(joint, frozen, desk.pid == original)
            break
        stop(mail)
        stop(desk)
        db.close()

rows = [json.dumps(x) for x in ({"to":"A"}, {"recipients":["B"]}, {"to":"C"})]
def old(x): return [x["to"]]
def new(x): return x["recipients"]
def both(x): return old(x) if "to" in x else new(x)
for read in old, new, both:
    for row in rows:
        try:
            print(read(json.loads(row)))
        except KeyError:
            print("blocked")
```
