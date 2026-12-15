# 04 · Correctness and verification

For each test, identify a mistake it would catch, a result that would reveal the mistake and a defect that could still slip through. Formal proofs and production monitoring are separate topics.

## 04.01 · Boundary value analysis

**Which six requests would you send to check a batch limit?**

**Decision.** A service accepts batches of 1 through 500 records inclusive. You have six requests against a slow test environment. All records are individually valid.

**Reasoning.** Split the possible counts into empty, permitted and oversized batches. Send 0, 1, 2, 499, 500 and 501 records. Expect a size error at 0 and 501 and acceptance everywhere else. Use prefixes of one list of valid, distinct records in isolated runs. Testing 499 and 501 alone would miss a rule that rejects exactly 500. Even all six checks would miss a rule that rejects only 501 among oversized batches. With a seventh request, try 502.

**Check.** A token becomes invalid at noon. Its validator reads whole seconds. Which cases distinguish “before noon” from “through noon”? Test 11:59:59, noon and 12:00:01. Only the first should succeed. Noon is the decisive case.

**Evidence.** [S1] [S6]

## 04.02 · Test-driven development

**How do you know a regression test would have caught the original bug?**

**Decision.** Retrying a completed request creates a second invoice. One request key identifies one intended invoice. A teammate proposes fixing the handler now and adding a test after reorganizing storage.

**Reasoning.** Start with empty storage. Submit a valid request, wait for success, then repeat it with the same key and payload. Count saved invoices even if both responses look identical. Seeing two where you expected one reproduces the defect. A connection error also fails the test but leaves the defect untested. Make the smallest change that passes. Try a fresh key for a new invoice and require two invoices in total, so a blanket ban on later requests fails. Simplify the code with both tests passing.

**Check.** A new parser test already passes on the faulty version. Can it protect the fix? First reproduce the reported failure with the original input, options and entry point. Check that the assertion observes the field that was wrong.

**Evidence.** [S2]

## 04.03 · Characterization testing and seams

**Should a strange legacy result become a permanent test expectation?**

**Decision.** You must extract a renewal calculation this week. It reads the system clock through a replaceable provider. February renewals appear to receive an extra day, and no written rule explains why.

**Reasoning.** The clock call is a seam, a point where you can change behavior without editing the code at that point. Supply a fixed clock in the test. Before extraction, record the dates returned for ordinary and leap-year February renewals and a March comparison. Fix the time zone too. Turn the observed dates into assertions and rerun them after extraction. A difference reveals a behavior change. Agreement leaves the policy question open. Label the February cases as observations and check who relies on them before changing the rule.

**Check.** An exporter emits a fresh run identifier each time. If only its format matters, how can a comparison stay useful? Check the format separately and exclude just that field when comparing the remaining output.

**Evidence.** [S3] [S7]

## 04.04 · Property-based testing

**Could a broken sort pass every generated test?**

**Decision.** A routine sorts integer readings and must retain duplicates. Thousands of generated lists yield outputs in nondecreasing order, yet operators report missing measurements.

**Reasoning.** A routine that always returns an empty list never produces an out-of-order pair. Even checking length and distinct values would let `[2, 2, 1]` become `[1, 1, 2]`. Save the input counts before calling the sort, in case it changes the list in place. Require nondecreasing order and exactly the same count for each value. Generate some lists from a small range, then measure how many tested lists actually contain duplicates. Keep the three-item example as a regression case alongside empty and single-item lists.

**Check.** A compressor and decompressor pass every round trip but reject another implementation’s files. What could they share? The same encoding mistake. Decode an independently produced file of known contents and have an independent decoder read your output.

**Evidence.** [S4] [S8]

## 04.05 · Test doubles and fidelity

**Can an in-memory repository establish that concurrent reservations are safe?**

**Decision.** Two workers sometimes reserve the last seat. The fake repository runs each entire reservation in sequence. Starting an isolated copy of the production database takes several seconds.

**Reasoning.** Keep the fake for sold-out responses. It cannot reproduce overlapping reservations. Test the real reservation code with matching database settings and two connections. For example, suppose PostgreSQL at Read Committed updates a seat only if it is still free. Pause the first transaction after it claims the seat. Confirm the second is waiting on the first, then commit the first. PostgreSQL rechecks the condition, so the second update should affect zero rows. Verify that only the winner received confirmation and that the committed seat belongs to that worker. This tests one ordering of events.

**Check.** A mail provider rarely times out. How can you check retries reliably? Make a double report a timeout, then success, and check the number of attempts. Separately run the real client against a deliberately slow test server to verify which error triggers the retry.

**Evidence.** [S5] [S9]

## Sources

The scenarios, checks and specific test choices are teaching examples. The sources establish the techniques and database behavior.

- S1 · Matthias Hamburg and Adam Roman, [Boundary Value Analysis According to the ISTQB Foundation Level Syllabus](https://istqb.org/wp-content/uploads/2025/10/Boundary-Value-Analysis-white-paper.pdf), pp. 1–4 — boundaries on both sides of a transition and their feasible neighbors. The six-request budget leaves out 502 under full three-value analysis.
- S2 · Kent Beck, [Test Driven Development: By Example](https://www.informit.com/store/test-driven-development-by-example-9780321146533), preface — write a failing test, make it pass and remove duplication. The invoice example exercises sequential retries.
- S3 · Michael Feathers, [Working Effectively with Legacy Code, “Seams”](https://www.informit.com/articles/article.aspx?p=359417&seqNum=2) — replacing a dependency without changing its caller.
- S4 · Koen Claessen and John Hughes, [QuickCheck: A Lightweight Tool for Random Testing of Haskell Programs](https://www.cs.tufts.edu/~nr/cs257/archive/john-hughes/quick.pdf), §2.4 — classifying generated cases can reveal that most are trivial.
- S5 · Andrew Trenk and Dillon Bly, [Software Engineering at Google, chapter 13, “Test Doubles”](https://abseil.io/resources/swe-book/html/ch13.html) — how closely a substitute reproduces relevant behavior and when to simulate rare errors.
- S6 · Maurício Aniche, [Effective Software Testing, chapter 2](https://livebook.manning.com/book/effective-software-testing/chapter-2/) — the preview introduces deriving cases from requirements and identifying partitions and boundaries.
- S7 · Michael Feathers, [Characterization Testing](https://michaelfeathers.silvrback.com/characterization-testing) — recording observed results before refactoring and investigating unexpected behavior.
- S8 · Maurício Aniche, [Effective Software Testing, chapter 5](https://livebook.manning.com/book/effective-software-testing/chapter-5/) — the preview explains how a framework searches for counterexamples to a property.
- S9 · PostgreSQL 18, [Transaction Isolation, §13.2.1](https://www.postgresql.org/docs/18/transaction-iso.html#XACT-READ-COMMITTED), [UPDATE](https://www.postgresql.org/docs/18/sql-update.html) and [System Information Functions](https://www.postgresql.org/docs/18/functions-info.html) — waiting, predicate rechecking, affected rows and identifying blocking sessions with `pg_blocking_pids`.

### Further reading

- Steve McConnell, [Code Complete, second edition](https://www.microsoftpressstore.com/store/code-complete-9780735635074) — Microsoft Press confirms the edition and scope. The developer testing chapter was unavailable for verification.
