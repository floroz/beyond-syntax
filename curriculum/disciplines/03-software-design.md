# 03 · Software design

Where should a change stop propagating? Predict which callers a change should disturb, then try to break that prediction. The cases, quantities and proposed designs are original teaching examples. Named implementations illustrate specific choices. The [research notebook](../../research/sources/03/README.md) records the evidence and its limits.

## 03.01 · Information hiding

**Why does changing a file format require edits in six jobs?**

**Decision.** Six jobs share a CSV parser. Each reads column two as an account and treats `-` as missing. In files marked version 2, the supplier moves the account to column one and uses a blank for missing. Should the parser learn the new rules?

**Reasoning.** A general parser knows where fields end. The supplier defines missing values. Give this supplier a decoder. Feed it `Rome,-` in the old format and `,Rome` under the new one. Both should yield Rome and a missing account. Keep malformed accounts distinct so a billing job can reject a row that a quality report must count. Format changes stop at the decoder. If the supplier now distinguishes withheld accounts from missing ones, revisit the jobs that care about that distinction.

**Check.** Two reports group warehouse statuses differently. Share the decoding of status codes. Keep each grouping with its report.

**Evidence.** [S1] [S2] [S14] · [Notes](../../research/sources/03/README.md#0301--a-parser-may-already-have-the-right-boundary)

## 03.02 · Functional cohesion

**Should a reviewer insist on splitting a 45-line function?**

**Decision.** A scanner handles quotes, escapes and commas. Proposed helpers for each special character share the same flags.

**Reasoning.** Trace `"a\",b",c` where backslash escapes the next character. The escaped quote contributes a literal quote. The first comma belongs to the field. The second separates fields. If a helper clears the escape flag too soon, the quote closes the field and the first comma splits it. Martin values naming steps even when readers must consult neighboring methods. Ousterhout sees that dependence as a reason to keep them together. Keep the transitions together, as CPython’s CSV scanner does. Extract a helper that checks the field limit and appends a character. It needs no quoting rules.

**Check.** Two scanners now need identical escape handling. Would you share it? Yes, if one operation can consume a complete escape and return the character and next position without either caller managing a hidden flag.

**Evidence.** [S3] [S4] [S15] · [Notes](../../research/sources/03/README.md#0302--test-the-extraction-against-a-character-that-does-two-jobs)

## 03.03 · Knowledge duplication

**Should two identical expiry calculations share a helper?**

**Decision.** Trials and drafts both expire after 30 days. A helper computes the end date from the start. It now takes an `isDraft` flag because operations wants 45 days for drafts. Login and cleanup each compare the trial end with the current time.

**Reasoning.** Try two changes. Extending retention should leave every trial untouched. Inline the flagged helper at its callers and keep each policy under its own name. Now test the exact trial cutoff. Login allows access while `now <= end`. Cleanup removes access when `now >= end`. Both act at equality. If the trial ends at that instant, have both ask the same `trialExpired` question and let login allow its inverse. Sharing the duration alone left the contradiction intact.

**Check.** Two exporters round to three decimals. Share the rounding policy when one specification governs both. Independent customer agreements can change separately even when the code matches today.

**Evidence.** [S5] [S16] · [Notes](../../research/sources/03/README.md#0303--one-bad-abstraction-and-one-missing-abstraction-can-coexist)

## 03.04 · Design by contract

**Can a caller promise there is enough stock?**

**Decision.** An importer and a scheduler each see five units and request three. Should the reservation routine require positive quantities and sufficient stock as preconditions?

**Reasoning.** A caller can supply a validated positive quantity. Reject zero when constructing it, where the importer still knows the row number. Stock can change between the check and the call. Make checking and deducting one indivisible operation. Specify both outcomes. If enough stock remains at that instant, the routine must succeed and deduct exactly that quantity. Otherwise it must report shortage and leave stock unchanged. These postconditions rule out always reporting shortage. The first reservation leaves two. The second reports shortage and leaves two. Both calls preserve the invariant that stock stays nonnegative. Java’s bounded queues make a similar distinction between inspecting capacity and attempting insertion.

**Check.** A private helper runs while its caller holds an exclusive stock lock through the deduction. Can it require sufficient stock? Yes, if the caller checks under that lock and all writers respect it.

**Evidence.** [S11] [S12] [S17] · [Notes](../../research/sources/03/README.md#0304--a-precondition-has-to-be-in-the-callers-power)

## 03.05 · Interface specification

**What belongs in a comment beside a well-named method?**

**Decision.** An internal Go `io.Reader` returns a byte count and an error. The current implementation reports end of file on a separate call. Should callers rely on that?

**Reasoning.** Read three bytes into a five-byte buffer. A `bytes.Reader` returns `(3, nil)` then `(0, EOF)`. Wrapping it with `iotest.DataErrReader` gives `(3, EOF)` immediately. A loop that exits on error before consuming the bytes loses all three in the second case. Martin prefers expressing internal rules in code. Ousterhout favors explicit interface comments. Both traces meet the contract. Write “Consume the first `n` bytes before handling `err`, even at EOF.” Test both traces. A short read alone cannot establish exhaustion.

**Check.** A header needs exactly five bytes. Choose a stronger contract such as Go’s `ReadFull`. Three bytes followed by end of file mean a truncated header.

**Evidence.** [S3] [S5] [S18] [S19] · [Notes](../../research/sources/03/README.md#0305--an-implementation-can-pass-its-own-tests-and-teach-the-wrong-contract)

## 03.06 · Strategy pattern

**Can every scheduling policy use the same selection function?**

**Decision.** A scheduler filters out blocked jobs, then dispatches one eligible job. It can pick the oldest job or the earliest deadline. A third policy waits until three jobs can run together.

**Reasoning.** For two eligible jobs, A arrived first and B is due first. Both selectors must return an eligible job. Always picking A meets that condition but fails the deadline rule. Test both membership and the specific policy, including ties. Skip selection on an empty set. The batch policy must wait here and may later dispatch three. Returning a dummy job would break the caller’s promise. Give batching its own decision about when and how many to dispatch. Kubernetes likewise separates scoring from permission to proceed.

**Check.** A customer weight now affects rank. Pass a weight table to the new strategy at setup if it still selects one job. A change to the weights alone needs only new data.

**Evidence.** [S6] [S7] [S20] · [Notes](../../research/sources/03/README.md#0306--the-outcome-set-matters-as-much-as-the-signature)

## 03.07 · Coupling and orthogonality

**Why does a logging migration break invoice arithmetic?**

**Decision.** A calculation reads currency, rounding rules and a logger from a request. Tests must now supply a logging token just to construct the request. Should they use a dummy token?

**Reasoning.** Try calling the calculation from a nightly job that has no request. A dummy token makes the job depend on knowing which request fields the calculation ignores. Pass amounts with their currency and a rounding policy. Return a breakdown for the caller to log. Logging changes can leave arithmetic tests alone. If every issued invoice needs an audit record, make the issuing operation handle recording failure. Simulate a failed write and check that issuance cannot report success.

**Check.** Should a published request API add a separate cancellation argument? Consider a second method that accepts cancellation explicitly. Go’s HTTP client kept its existing method by carrying cancellation on the request, whose lifetime fits the operation.

**Evidence.** [S2] [S12] [S21] · [Notes](../../research/sources/03/README.md#0307--count-the-facts-a-caller-must-manufacture)

## 03.08 · Legacy seams

**How can you inspect a billing job without sending invoices?**

**Decision.** A legacy job calculates discounts and sends invoices. Before passing a fake sender down five calls, check how the job selects its mail backend.

**Reasoning.** Django’s test runner replaces the normal mail backend with an in-memory outbox. The send call is a seam where behavior can vary. Test setup is the enabling point where the choice is made. A direct vendor client bypasses that replacement. Disable external delivery and use synthetic accounts. If the job constructs that client itself, let its caller supply a recorder. For a discount advertised at 100, vary only the amount across 99.99, 100 and 100.01. Inspect recipients and totals. Record observed behavior before judging it against the offer.

**Check.** A renewal job reads the clock twice. A fixed date hides a midnight crossing. Supply a clock that returns consecutive instants on opposite sides of midnight and check which date each decision uses.

**Evidence.** [S8] [S9] [S13] [S22] · [Notes](../../research/sources/03/README.md#0308--find-the-choice-that-is-already-available)

## 03.09 · Behavior-preserving refactoring

**Should a rounding bug be fixed while extracting a calculation?**

**Decision.** One billing path rounds each fee to cents. Another rounds the sum. For new bills, both must now round only the sum. Can a shared helper replace both immediately?

**Reasoning.** With exact decimals and half-up rounding, two fees of 0.005 yield 0.02 separately and 0.01 together. Two fees of 0.004 yield 0.00 separately and 0.01 together. The old rule can err in either direction. Record both paths’ results. Extract each calculation unchanged and compare it with its predecessor on the same inputs. Compare pure calculations only. Running both invoice writers could bill twice. For new bills, replace the first path’s two old expectations with 0.01. Watch those two checks fail before implementing the approved rule. Now share the calculation for new bills.

**Check.** An export must reproduce historical bills exactly. Keep the old rule for that export. A new billing decision need not rewrite the past.

**Evidence.** [S10] [S13] [S23] · [Notes](../../research/sources/03/README.md#0309--a-counterexample-in-each-direction)

## Sources

- S1 · David L. Parnas, [On the Criteria To Be Used in Decomposing Systems into Modules](https://www.cs.lafayette.edu/~gexia/cs301/resources/parnas.html), KWIC change analysis and “Improvement in Circular Shift Module”.
- S2 · Steve McConnell, [Code Complete, §5.3](https://www.microsoftpressstore.com/articles/article.aspx?p=2222451&seqNum=3), “Hide Secrets” and “Keep Coupling Loose”, especially “Flexibility”.
- S3 · John Ousterhout and Robert C. Martin, [A Philosophy of Software Design vs. Clean Code](https://github.com/johnousterhout/aposd-vs-clean-code), “Method Length Summary” and “Comments Summary”.
- S4 · Robert C. Martin, [Clean Code](https://www.informit.com/articles/article.aspx?p=1235624&seqNum=6), chapter 1, “The Boy Scout Rule”.
- S5 · David Thomas and Andrew Hunt, [The Pragmatic Programmer, DRY](https://media.pragprog.com/titles/tpp20/dry.pdf), PDF pp. 9–10, independent validations and documentation.
- S6 · Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides, [Design Patterns](https://people.csail.mit.edu/addy/pattern/chap2.htm), chapter 2, “Compositor and Composition”, table 2.2.
- S7 · Alan Shalloway and James R. Trott, [Design Patterns Explained](https://www.informit.com/articles/article.aspx?p=1398602&seqNum=4), “The Strategy Pattern”, problem and consequences.
- S8 · Michael Feathers, [Working Effectively with Legacy Code](https://ptgmedia.pearsoncmg.com/images/9780131177055/samplepages/0131177052.pdf#page=36), chapter 4, pp. 36, 41–42.
- S9 · Martin Fowler, [Legacy Seam](https://martinfowler.com/bliki/LegacySeam.html), shipping function and locator alternatives.
- S10 · Martin Fowler, [Refactoring](https://martinfowler.com/books/refactoring.html), opening definition, and [An Example of Preparatory Refactoring](https://martinfowler.com/articles/preparatory-refactoring-example.html), “The Two Hats”.
- S11 · Eiffel Software, [Design by Contract and Assertions](https://www.eiffel.org/doc/eiffel/I2E-_Design_by_Contract_and_Assertions), “The role of assertions”, `ACCOUNT.withdraw`.
- S12 · David Thomas and Andrew Hunt, [The Pragmatic Programmer tips](https://pragprog.com/tips/), tips 17 and 37.
- S13 · Michael Feathers, [Characterization Testing](https://michaelfeathers.silvrback.com/characterization-testing), text conversion example and closing user report.
- S14 · Kevin Altis and coauthors, [PEP 305, CSV File API](https://peps.python.org/pep-0305/), “Application Domain”.
- S15 · CPython contributors, [\_csv.c, v3.13.0](https://github.com/python/cpython/blob/v3.13.0/Modules/_csv.c#L658-L805), `parse_add_char` and `parse_process_char`.
- S16 · Sandi Metz, [The Wrong Abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction), parameter proliferation and three recovery steps.
- S17 · Oracle, [Java SE 21 BlockingQueue](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/BlockingQueue.html), `offer(E)` and `remainingCapacity()`.
- S18 · Go authors, [io package source](https://go.dev/src/io/io.go), `Reader` and `ReadFull`.
- S19 · Go authors, [bytes.Reader.Read](https://go.dev/src/bytes/reader.go#L39) and [iotest.DataErrReader](https://go.dev/src/testing/iotest/reader.go#L42), final read paths.
- S20 · Kubernetes authors, [Scheduling Framework](https://kubernetes.io/docs/concepts/scheduling-eviction/scheduling-framework/), “Filter”, “Score” and “Permit”.
- S21 · Jean Barkhuysen and Matt T. Proud, [Contexts and structs](https://go.dev/blog/context-and-structs), `Worker` and the compatibility exception for `net/http`.
- S22 · Django Software Foundation, [Testing tools, Django 5.2](https://docs.djangoproject.com/en/5.2/topics/testing/tools/#email-services), “Email services”.
- S23 · GitHub, [Scientist](https://github.com/github/scientist#designing-an-experiment), “How do I science?” and “Designing an experiment”.
