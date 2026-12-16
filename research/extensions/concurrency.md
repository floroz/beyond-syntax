# When can the next request make progress?

16 December 2026 · [Evidence register](README.md) · [Earlier analysis of competing claims](../investigations/conflicts.md)

One request can run while another is unfinished, promise the same room and leave a perfectly ordinary final record. The three experiments below distinguish when a request can run, when its promise takes effect and whose action can unblock it. All observations come from local synthetic runs on CPython 3.9.6, macOS 27.2.1 arm64, 12 logical CPUs reported. The [reproduction code](#reproduction) uses only the standard library.

## Execution models

**Documented decision.** Python's event loop manual [Loop] considers file reads and a sum of squares. A synchronous call on the loop occupies its sole task runner. The manual shows handing file work to threads and computation to processes. Can a second request finish sooner, and would it see what the first request changed?

**Protocol.** Two handlers report ready before timing begins. A sets an ordinary in-memory marker from free to held and acknowledges the write. The controller waits about 10 ms after this acknowledgement, then submits B. B reports its local marker immediately on starting and spends at least 40 ms of thread CPU on arithmetic. A either reads one byte synchronously, awaits that byte on a nonblocking socket or spends at least 120 ms of thread CPU on the same arithmetic. The controller supplies the byte at or just after 120 ms, independently of B. The marker stays set throughout. It tests visibility only.

Use one loop for both handlers, one loop per thread in a single interpreter, or one loop per fresh interpreter process. The latter two allocate a second execution resource up front. The controller is separate in all nine trials. The table gives **observed milliseconds** from sending A, rounded to one decimal. Start and finish mean receipt of the corresponding messages on the controller's single monotonic clock. Transport and scheduling contribute to those times. The send time for B is sampled immediately before dispatch.

| Placement | A's work | B sent | B start | B finish | A finish | B saw |
|---|---|---:|---:|---:|---:|---|
| One loop | Synchronous read | 12.6 | 120.8 | 161.0 | 120.7 | held |
| One loop | Suspended read | 12.6 | 12.8 | 53.0 | 120.1 | held |
| One loop | CPU | 12.4 | 122.3 | 162.6 | 122.2 | held |
| Two threads | Synchronous read | 12.5 | 12.7 | 52.8 | 120.8 | held |
| Two threads | Suspended read | 12.6 | 12.8 | 53.6 | 121.2 | held |
| Two threads | CPU | 11.8 | 24.6 | 107.3 | 161.8 | held |
| Two processes | Synchronous read | 11.3 | 11.5 | 51.5 | 125.1 | free |
| Two processes | Suspended read | 11.9 | 12.1 | 52.4 | 125.2 | free |
| Two processes | CPU | 12.6 | 12.9 | 53.5 | 121.7 | free |

**Inference [Tasks, Threads, Processes, Clocks].** On the single loop, B used A's suspended interval. A synchronous read leaves the CPU available to the OS but gives this loop no opportunity to dispatch B. CPU work without suspension has the same effect on B. Merely declaring the handler async changes neither outcome.

The threads made concurrent progress even on the CPU pair. B finished first. This interpreter's global interpreter lock permits only one thread at a time to execute Python code. The processes offer stronger evidence of parallel work. They consumed at least 120 + 40 = 160 ms of thread CPU within 121.7 ms elapsed, so at least about 38 ms of CPU service overlapped, allowing for clock precision. The bound includes clock checks and system work on those threads. It cannot identify which instructions ran together. The same calculation would give no positive lower bound for the threads.

**Repeat check.** Running the embedded probes again preserved all nine visibility and completion orders, all hold replies and the transfer graphs. The CPU pair finished in 161.5 ms on the loop, 161.5 ms on threads and 134.9 ms on processes. The parallelism inference survived a change in elapsed time.

**Counterexample to using finish order as a deadline check.** Run only `trial('loop','await')` in the [execution probe](#execution-probe), change B's CPU target from 0.04 to 0.14 seconds and record `now()` immediately after `A.sendall(b'x')`. B was dispatched at 11.18 ms. The send returned at 125.04 ms. The controller received B's finish at 152.12 ms and A's at 152.23 ms. Even ignoring delivery delays, B needed at least 140 ms of CPU in a window of at most 113.86 ms. B finished first because A could not resume until B yielded. Sending the byte and finishing A are different deadlines. The probe measures local socket sends and controller observations, with no timing of delivery to an external client.

**Choice.** Keep one loop for genuinely suspending I/O and short computation. A blocking library and a need for common local state favor a bounded thread pool. For sustained Python calculation on this runtime, spare cores and affordable data exchange favor processes. A process-local hold map would let each process see an empty room. Use an authoritative owner reachable by both, or route every competing operation to a single owner. A native extension that releases the interpreter lock can change the CPU choice. A one-worker pool or a single CPU quota can remove the expected advantage. These are individual traces with spare workers. They exclude launch time, bulk data transfer, contention under load and production latency distributions.

## Temporary holds

**Promise.** One yes confers the sole temporary hold for a fixed room and slot until release or expiry. Neither occurs during the run. There is one live in-memory owner on one loop, no reentrant callbacks and no other writers. Django's documented lookup-then-create race [Lookup] illustrates the same question at a database boundary. What enforces the decision after an earlier observation of absence?

**Forced schedule.** A observes room R free and suspends on a gate representing unfinished preparation. B requests R, then C requests independent room S. Give each a turn before opening the gate. The split implementation writes from the old observation. The owner implementation treats that observation as advisory and repeats the check immediately beside the write, with no possible suspension between them. The lock variants acquire before checking and retain the lock across the entire pause [Locks]. Each request replies only after its decision.

| Observed implementation | Replies while A paused | Replies after release | Yeses for R | Final R owner | Did S finish during pause? |
|---|---|---|---:|---|---|
| Split check and claim | B yes, C yes | A yes | 2 | A | Yes |
| Uninterrupted owner check and claim | B yes, C yes | A no | 1 | B | Yes |
| One lock per room | C yes | A yes, B no | 1 | A | Yes |
| One lock for all rooms | None | A yes, B no, C yes | 1 | A | No |

**Inference.** The split run lost B's claim in the map while B still possessed a yes. A single thread was enough. Counting final entries would miss the failure. With an uninterrupted owner operation the successful write decides the winner. With the keyed lock, A excludes B throughout preparation and commits first. Both satisfy exclusivity. Only the latter preserves A's priority in this schedule. If preparation is speculative and cheap, rechecking lets another caller win without waiting. If doing the work twice is unacceptable, serializing it for R can be worth the wait. A global lock simplifies the protocol when the invariant spans all rooms, at the observed cost to C.

**Counterexamples.** A no-suspension region on one loop cannot exclude a second writer in another thread or process. Locking only the requested room cannot enforce a building-wide quota. For arbitrary overlapping intervals, a unique start time is insufficient even inside a database. See [schedule ownership](data.md#schedule-ownership). This experiment establishes neither durable booking nor recovery from an expired holder performing a late write.

## Transfer waits

**Documented distinction.** PostgreSQL's account example [Deadlocks] shows that a second update can close a cycle even without explicit lock commands. Compare a delayed release to a pair of opposed transfers in a local model. Each account starts at 10. T moves one unit A→B, U moves one B→A, V moves one C→D. Each task holds exclusive locks until both balance changes are done. No suspension occurs between those changes. V tests whether independent work still progresses.

**Measurement.** Start T, U and V in that order, giving each a turn. In the slow case gate T after both acquisitions. In the other cases gate T after the first. Record a request before awaiting acquisition, remove that request on return and record ownership only on success. Remove ownership at release. At each reported snapshot check held keys against the actual locked flags and require a current owner for every wait. An earlier sample immediately after release caught an unowned lock before its waiter resumed. Counting that as a dependency would be wrong. The second snapshot below allows four loop turns after opening the gate.

| Observed rule | While T is gated | After opening the gate, before any intervention |
|---|---|---|
| Slow holder | T owns A and B. U waits for B from T. V finished. | T then U finished. All locks free. |
| Source first | T owns A. U owns B and waits for A from T. V finished. | T now also waits for B from U. Both still hold their first lock. |
| Common order A < B < C < D | T owns A. U waits for A from T while holding nothing. V finished. | T acquired B and finished, then U finished. All locks free. |
| One lock for every transfer | T owns the lock. U and V both wait for T. | T, U and V finished in order. All locks free. |

**Diagnosis.** Before the gate opened, the source-first run still had an external way forward. Afterward T needed U to release B and U needed T to release A. Each release required completing the blocked acquisition. With these exclusive locks and no outside intervention there was no next step for either transfer. Four turns of inactivity alone would prove nothing. The slow case had no return edge. A slow external dependency can still stall it indefinitely.

**Intervention observed.** After verifying both edges, the harness explicitly cancelled U before either contested transfer mutated balances. Unwinding released B and T completed. Balances A through D were (9, 11, 9, 11). All other runs finished at (10, 10, 9, 11). Cancellation dropped U's work. A system owing both transfers would need to recover or retry U safely. PostgreSQL instead detects cycles and aborts a participant of its choosing. Local lock release alone cannot roll back a partial debit.

**Limit of the transfer analogy.** A room move names a particular hold. Suppose its owner releases it between cancellation of the move and a retry. The destination can still be free. Writing there on that evidence alone resurrects the released hold. Recheck the source identity and expected state as well as destination availability under both locks. This is a constructed counterexample. The balance probe has no such release or retry.

**Why ordering works here.** Along any cycle each task would hold one key and need a strictly larger one, eventually requiring the first key to be larger than itself. Sort distinct lock keys across every path while preserving the original debit direction. This proof assumes fixed exclusive modes, distinct accounts and one order over all relevant resources. Upgrades or waiting on a service outside that order can invalidate it. If transfers are rare and the resource set is hard to discover, a single lock removes this particular nesting hazard at low implementation cost. The V trace shows what that simplicity costs when disjoint work matters. Neither remedy bounds holder time.

## Reading notes

All items were publicly accessible on **16 December 2026**. Access was partial, covering the passages listed. These are original summaries with links. No third-party manual text or examples are redistributed. The code and measurements below are original. Python Software Foundation references use the archived 3.9.25 manuals for the 3.9 line. The measured patch version was 3.9.6. Conclusions about scheduling and clocks are scoped to this run.

* **[Loop]** Python Software Foundation, [Event Loop](https://docs.python.org/3.9/library/asyncio-eventloop.html#asyncio.loop.run_in_executor), “Executing code in thread or process pools”, file-read and arithmetic examples, and [`loop.sock_recv`](https://docs.python.org/3.9/library/asyncio-eventloop.html#asyncio.loop.sock_recv). The examples separate blocking work from the loop and the socket coroutine expects a nonblocking socket. They give no throughput ranking or guarantee that a read will need to suspend.
* **[Tasks]** Python Software Foundation, [Coroutines and Tasks](https://docs.python.org/3.9/library/asyncio-task.html#task-object), “Task Object” scheduling paragraph and “Running in Threads” example and GIL note. A pending future frees the loop to run another task. Thread offload can help blocking calls and native code that releases the interpreter lock. A completed awaitable need not provide the pause used here.
* **[Threads]** Python Software Foundation, [threading — Thread-based parallelism](https://docs.python.org/3.9/library/threading.html), introductory CPython implementation note. The interpreter lock limits simultaneous Python execution but leaves room for overlapping I/O. It offers no atomicity guarantee for a check spanning two turns or a scheduling deadline.
* **[Processes]** Python Software Foundation, [multiprocessing — Process-based parallelism](https://docs.python.org/3.9/library/multiprocessing.html), “Introduction” and “Contexts and start methods”, spawn entry. Separate interpreters can escape the common interpreter lock. A fresh interpreter needs an explicit path for shared data. The harness launches fresh Python executables directly and passes socket descriptors. It does not measure a multiprocessing pool or rule out shared memory.
* **[Clocks]** Python Software Foundation, [time — Time access and conversions](https://docs.python.org/3.9/library/time.html#time.thread_time), entries for `thread_time()` and `monotonic()`. The former measures the calling thread's user and system CPU, excluding sleep. The latter measures elapsed differences without wall-clock corrections. Only the controller compares elapsed timestamps. Clock readings do not locate the exact instruction at which a handler started.
* **[Locks]** Python Software Foundation, [Synchronization Primitives](https://docs.python.org/3.9/library/asyncio-sync.html#lock), “Lock” acquisition, release and context manager semantics, “Event” flag and wait. A mutex serializes cooperating tasks, and an unset event holds a task until signalled. These objects are unsuitable for OS-thread synchronization. The owner identities are instrumentation added here.
* **[Lookup]** Django Software Foundation, [Django 5.2 QuerySet API reference](https://docs.djangoproject.com/en/5.2/ref/models/querysets/#get-or-create), `get_or_create()`, concurrent Person example and uniqueness warning. The helper's guarantee depends on database enforcement of uniqueness over the lookup fields. That guarantee alone does not choose which requester deserves the room or enforce interval overlap.
* **[Deadlocks]** PostgreSQL Global Development Group, [PostgreSQL 18, Explicit Locking](https://www.postgresql.org/docs/18/explicit-locking.html#LOCKING-DEADLOCKS), §13.3.4, accounts 11111 and 22222, avoidance, retry and indefinite wait paragraphs. Opposed updates can leave each transaction dependent on the other. The server breaks a detected cycle by aborting one participant. Consistent acquisition order and acquiring the needed strength initially address different hazards. No server was exercised here and no victim choice is implied.

## Reproduction

Run each block independently with `python3 -` on standard input, with assertions enabled. The first uses POSIX socket pairs and descriptor passing. Its one-byte messages are ready (`r`), dispatch (`g`), held or free (`h` or `f`), release (`x`) and done (`d`). Times vary. The other blocks force particular interleavings on the tested event loop. They sample histories, with no estimate of their frequency.

### Execution probe

```python
import sys, subprocess, socket, time
worker = """
import asyncio as a, sys, socket, time, threading
state = ['free']
async def serve(who, fd, kind):
    s = socket.socket(fileno=int(fd))
    s.setblocking(False)
    loop = a.get_running_loop()
    s.sendall(b'r')
    assert await loop.sock_recv(s,1) == b'g'
    if who == 'A':
        state[0] = 'held'
    s.sendall(b'h' if state[0] == 'held' else b'f')
    if who == 'B' or kind == 'cpu':
        end = time.thread_time() + (0.12 if who=='A' else 0.04)
        while time.thread_time() < end:
            for i in range(500): x = i*i
    elif kind == 'read':
        s.settimeout(3)
        assert s.recv(1) == b'x'
    else:
        assert await loop.sock_recv(s,1) == b'x'
    s.sendall(b'd')
    s.close()
mode,kind,names,*fds=sys.argv[1:]
async def service(jobs):
    await a.gather(*(serve(n,fd,kind) for n,fd in jobs))
jobs=list(zip(names,fds))
if mode=='threads':
    ts=[threading.Thread(target=a.run,args=(service([j]),)) for j in jobs]
    for t in ts: t.start()
    for t in ts: t.join()
else: a.run(service(jobs))
"""
def trial(mode,kind):
    (A,X),(B,Y)=socket.socketpair(),socket.socketpair()
    for s in (A,B): s.settimeout(4)
    def start(names,*ends):
        fds=[s.fileno() for s in ends]
        return subprocess.Popen([sys.executable,'-c',worker,mode,kind,names,*map(str,fds)],pass_fds=fds)
    ps=[start('A',X),start('B',Y)] if mode=='processes' else [start('AB',X,Y)]
    X.close()
    Y.close()
    try:
        assert A.recv(1)==B.recv(1)==b'r'
        t=time.monotonic()
        def now(): return round(1000*(time.monotonic()-t),2)
        A.sendall(b'g')
        assert A.recv(1)==b'h'
        time.sleep(.010)
        go=now()
        B.sendall(b'g')
        import select
        events=[]
        pending=[A,B]
        release=kind!='cpu'
        while pending:
            readable,_,_=select.select(pending,[],[],max(0,.12-(time.monotonic()-t)) if release else 3)
            if release and time.monotonic()-t>=.12:
                A.sendall(b'x')
                release=False
            if not readable:
                assert now()<3000
            for s in readable:
                c=s.recv(1)
                assert c in (b'h',b'f',b'd')
                events.append(('A' if s==A else 'B',c.decode(),now()))
                if c==b'd': pending.remove(s)
        print(mode,kind,go,events)
    finally:
        A.close()
        B.close()
        for p in ps:
            try: p.wait(timeout=2)
            except subprocess.TimeoutExpired: p.kill(); p.wait()
            assert p.returncode==0
for mode in ('loop','threads','processes'):
    for kind in ('read','await','cpu'): trial(mode,kind)
```

### Hold probe

```python
import asyncio as a
async def holds(mode):
    held, replies = {}, {}
    locks = {k:a.Lock() for k in ('R','S','all')}
    gate = a.Event()
    async def claim(w,k):
        if k in held: return False
        if w=='A': await gate.wait()
        if mode=='owner' and k in held: return False
        held[k] = w
        return True
    async def request(w,k):
        if mode in ('room','all'):
            async with locks[k if mode=='room' else 'all']:
                replies[w] = await claim(w,k)
        else: replies[w] = await claim(w,k)
    jobs = []
    for w,k in ['AR','BR','CS']:
        jobs.append(a.create_task(request(w,k)))
        await a.sleep(0)
    print(mode, 'paused',replies.copy(),end=' ')
    gate.set()
    await a.gather(*jobs)
    print('final', replies,held)
for mode in ('split','owner','room','all'):
    a.run(a.wait_for(holds(mode),2))
```

### Transfer probe

```python
import asyncio as a
from contextlib import AsyncExitStack
async def transfer(mode):
    locks = {k:a.Lock() for k in 'ABCD*'}
    owner, waiting, done = {}, {}, []
    cash = dict.fromkeys('ABCD',10)
    gate = a.Event()
    async def move(w,src,dst):
        keys = [src,dst]
        if mode=='ordered': keys.sort()
        if mode=='coarse': keys=['*']
        async with AsyncExitStack() as stack:
            for i,k in enumerate(keys):
                waiting[w]=k
                try: await stack.enter_async_context(locks[k])
                finally: del waiting[w]
                owner[k]=w
                stack.callback(owner.pop,k)
                if i==0 and w=='T' and mode!='slow': await gate.wait()
            if w=='T' and mode=='slow': await gate.wait()
            cash[src]-=1
            cash[dst]+=1
            done.append(w)
    def snap():
        assert set(owner)=={k for k in locks if locks[k].locked()}
        assert all(k in owner for k in waiting.values())
        return (owner.copy(),waiting.copy(),done.copy())
    jobs = {}
    for w,s,d in ['TAB','UBA','VCD']:
        jobs[w]=a.create_task(move(w,s,d))
        await a.sleep(0)
    print(mode,snap(),end=' ')
    gate.set()
    for _ in range(4): await a.sleep(0)
    print(snap(),end=' ')
    if mode=='cycle':
        assert waiting=={'U':'A','T':'B'} and owner=={'A':'T','B':'U'}
        jobs['U'].cancel()
    results=await a.gather(*jobs.values(),return_exceptions=True)
    assert all(r is None or isinstance(r,a.CancelledError) for r in results)
    print(snap(),cash)
for mode in ('slow','cycle','ordered','coarse'):
    a.run(a.wait_for(transfer(mode),2))
```
