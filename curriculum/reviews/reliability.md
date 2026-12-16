# Reliability and Production Engineering review

## Manuscripts

Two independent pairs of model simulations read the introduction and all eleven lessons. Each pair included an engineer new to production reliability and a specialist instructor. They saw only the reader-facing text and code, without media, editorial notes, earlier versions or the other reader’s feedback. No human learners participated.

### First reading · `4f1ebaf`

The learner traced the 22 ms trail response to the cache, then questioned whether late removal proved late delivery. The instructor found two ways to spend the same money twice. Separate transactions could each see 500 points. A frozen till could send a refund without leaving the reservation that the fallback expected.

In `21e6ebb` the cache records receipt separately from processing. Breakfast and voucher conversion lock the same account. The fallback must recover outstanding refunds before accepting more. The release test selects the new sender and verifies which version delivered the message. The payment example explains when a worker becomes free. The engineer’s decision now precedes the cutover clock and the checkout timings.

### Second reading · `21e6ebb` and recheck of the changes in `2cac082`

The learner could trace all eleven snippets and asked what happens if a worker runs before the release team can pause it. The instructor found a counterexample to replacing a failed batch. Someone else might already have issued the same 34 vouchers under another ID.

The revised example counts two failed jobs and 31 waiting just before the pickup, then three failed and 30 waiting if it runs first. The ferry operator checks for other batches and outstanding sends before issuing replacements. Message and payment retries require protection through the last possible arrival. Both readers rechecked the five changed pieces and caught one lingering reference to two failures. The closing instruction now covers every failed delivery.

### Verification

The twelve archives in `92b297d` match `d5d089a` byte for byte. Chrome switched editions and followed original navigation across all twelve routes at 320 and 1280 px. The project check passed all 62 tests. The production Chrome code test included every revised example at 320 px. The Vite manuscript test ran again after the final wording correction.

Node ran the TypeScript fragments with controlled inputs. SQLite exercised the guarded studio update against a deletion, laptop save, repeated import and later deletion. Four failover schedules and all eleven whole-minute delays for extra boarding capacity matched the worked answers. These checks used simulated services and did not test a live provider or PostgreSQL concurrency.

**Human check.** Give an engineer a definitive failure for Tern and a partner report with another 34 vouchers under a different name. Ask which records they would compare, who may still act and how many vouchers they would authorize now.

## Rendered lessons

Two independent pairs of model simulations reviewed the introduction and all eleven revised lessons in Chrome. Each pair included a practicing engineer new to production reliability and a specialist instructor. They read the visible lessons, traced the snippets, inspected desktop and 320 px screenshots and tried changed cases without seeing implementation notes or earlier feedback. No human learners participated.

### First pass · `407d8d0`

Both readers understood who could approve breakfast before and after the switch. The learner read “Decide at” twice because deciding to return also took 20 seconds. The instructor tried a 35-second test at 07:51:51. The clock showed four seconds to spare while the next paragraph still recommended abandoning the move.

In `b86d2de` the clocks show which database reopens and precede the worked failure. The later illustration stays with the overnight job and its separate voucher issuer. The worked answers in Cutover, Paging, Failure isolation and Staged deployment now name the settings behind them. The time sliders include their selected clocks in their accessible names and the focus outline clears the labels.

The learner could calculate how many passengers would miss boarding without ever deciding whether to replace an unconfirmed voucher. In `55f1f60` a new exercise compares Tern’s outcome with a potential replacement for the same people. Only one of six cases permits a fresh batch. The boarding exercise follows once the terminal has established that work really is missing.

### Second pass · `55f1f60` and recheck of `c9dd784`

Both readers predicted the changed outcomes across all twelve exercises. They could enter Cutover directly and use the time table and three aligned clocks to decide when to stop. Starting the shorter test at 07:51:55 uses the last available second. The overnight job then challenges the assumption that all writers have stopped.

The instructor spotted that the studio picture already gave the reopening time. The revised question asks whether 14 minutes from discovery meets the 15-minute limit. Both readers counted the three minutes before discovery and explained why the team met only its target for lost work. They also rechecked the taxi illustration’s one-minute delay and saw the expected Welsh greeting described before the test inbox revealed English. Both cleared the revision.

The project check passed all 62 tests. All 15 scoped production Chrome tests passed, including phone code layout, automated accessibility checks on lesson bodies and the skip path. A separate Chrome walk covered 190 settings across the twelve exercises, replay and reduced motion on all eleven illustrations, and edition switching at 320 and 1280 px. Node and SQLite repeated the controlled snippet checks described above. No live service or screen reader was tested.

**Human check.** At the exact cutover deadline, tell an engineer that the old voucher job still has a connection. Ask what evidence would let them reopen. On a phone, check whether a reader can distinguish 34 possible duplicate vouchers from 34 actual duplicates without counting the small ticket symbols.
