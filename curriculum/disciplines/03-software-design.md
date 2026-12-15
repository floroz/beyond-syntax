# 03 · Software design

Choose boundaries inside a codebase by asking what callers must know, which promises they rely on and what a future change would disturb. Deployment architecture and product design are outside this scope.

## 03.01 · Information hiding

**Why does changing a file format require edits in six jobs?**

**Decision.** Six import jobs share a parser. Each still knows which column carries the account number and how the supplier marks missing values. A second format arrives next month.

**Reasoning.** The parser hides how to split a row, yet exposes how the supplier represents an account. Give the import module responsibility for translating each format into named fields. Distinguish a missing account from a malformed one so each job can decide which records to accept. The module is deep because one small interface hides two sets of conventions. Reorder the columns in a sample file and update only the mapping. All six jobs should produce the same results.

**Check.** Two reports group warehouse statuses differently. What can they share? Decode each stored value once according to the warehouse specification. Let each report group the decoded statuses.

**Evidence.** [S1] [S2] [S3]

## 03.02 · Functional cohesion

**Should a reviewer insist on splitting a 45-line function?**

**Decision.** A scanner tracks quotes, escapes and delimiters in one pass. Five proposed helpers would each update the same state. A separate block formats diagnostic messages.

**Reasoning.** Martin and Ousterhout agree that splitting can go too far. Martin sees value in naming each distinct operation. Ousterhout asks how much a reader can safely ignore after extraction. Here, tracing an escaped quote requires knowing which helper clears the escape flag before another checks it. Keep those transitions together. Extract the formatter because it needs only a position and an error kind. Compare both versions by asking a reader to explain why an escaped quote leaves the quoted field open.

**Check.** A ten-line invoice routine also converts currencies using a dated rate table. Which part merits extraction? Conversion has its own rules and can be tested without building an invoice.

**Evidence.** [S3] [S4]

## 03.03 · Knowledge duplication

**Should two identical calculations share a helper?**

**Decision.** Trial access and draft retention both expire after 30 days. Sales sets trial terms while operations owns retention. A nightly job independently calculates trial expiry.

**Reasoning.** The “don’t repeat yourself” principle concerns knowledge. Imagine operations extends retention to 45 days. A shared expiry constant would silently extend trials. Give each policy its own name. Now imagine sales shortens trials. The access check and nightly job must agree, so have both call the same trial rule. They can disagree even if they share the number 30, for example if one includes the cutoff instant and the other excludes it.

**Check.** Two exporters round to three decimals. Would a precision change apply to both? Share the rule if one file specification governs them. Keep independent contracts separate.

**Evidence.** [S5]

## 03.04 · Design by contract

**Where should an inventory reservation reject an invalid quantity?**

**Decision.** An importer validates quantities before reserving stock. A scheduler will call the reservation routine directly. Zero and negative quantities are invalid. Insufficient stock is routine.

**Reasoning.** Make a positive quantity the caller’s obligation, or precondition. Require both callers to construct a validated quantity that rejects invalid input. The importer can still report the row number. Define the routine’s promises, or postconditions, for valid requests. Reserving three of five leaves two. Requesting six of five returns a shortage and leaves five. Available stock stays nonnegative after every operation, an invariant. Keeping shortage in the result lets callers request stock without first having to guarantee availability.

**Check.** A date range has reversed endpoints or contains no bookings. Which is invalid? Reject reversed endpoints when creating the range. Return an empty collection for a valid quiet period.

**Evidence.** [S11] [S12]

## 03.05 · Interface specification

**What belongs in a comment beside a well-named method?**

**Decision.** An internal method called `readBatch(limit)` consumes a stream. Callers need to know whether a short batch means exhaustion and who closes the stream. A comment describes the loop.

**Reasoning.** Martin and Ousterhout both see a role for public API documentation. For internal interfaces, Martin prefers to express more in code and worries that comments mislead. Ousterhout gives more weight to what readers must infer without them. Replace the loop narration with a caller’s guarantee. For a positive limit, return either a nonempty batch of at most that size or an explicit end marker. The caller closes the stream. With a limit of five, test a sequence of two records, one more record, then end. Stopping at the first short batch would lose data.

**Check.** A sort deliberately preserves ties. What should callers learn? Document that equal keys retain their original order and test with two distinct records sharing a key.

**Evidence.** [S3] [S5]

## 03.06 · Strategy pattern

**When does a conditional deserve interchangeable implementations?**

**Decision.** A scheduler assigns jobs by arrival order or deadline. A third policy will score jobs using customer weights. All policies must select one eligible job whenever any exist.

**Reasoning.** Give the scheduler responsibility for filtering jobs and dispatching the result. If no jobs qualify, skip selection. Otherwise call the chosen ranking function with the eligible jobs. Give the weighted function its own lookup table at setup so other policies need no new arguments. Test every policy against one promise. It must return a member of the supplied set, even when scores tie. Then test each ranking rule separately. A setup branch can choose the function. If only sort direction varies, a direction option suffices.

**Check.** Three shipping carriers quote different prices. What varies? Use a table for different rates in one formula. Use separate strategies for different formulas that can honor the same quotation contract.

**Evidence.** [S6] [S7]

## 03.07 · Coupling and orthogonality

**Why does a change to logging break invoice calculations?**

**Decision.** A calculation reads currency, precision and a logger from a request object. A logging migration changes how that object is constructed. Dozens of arithmetic tests fail before calculating a total.

**Reasoning.** One parameter conceals several dependencies. Pass amounts with their currency and a rounding policy that specifies precision. Let the caller log the returned breakdown. Arithmetic tests can now run without a logger. The two concerns are orthogonal when changing how messages are recorded leaves the calculation alone. If recording an audit event is mandatory, the enclosing operation must still handle recording failure. Test that it cannot report success when the required event is missing.

**Check.** A filename generator receives the application configuration. Which dependency can disappear? Pass the naming convention and date directly. A cache setting should have no effect on the generator’s tests.

**Evidence.** [S2] [S12]

## 03.08 · Legacy seams

**How can you exercise an old billing job without sending real invoices?**

**Decision.** A batch routine calculates charges and immediately sends each invoice through a hardwired mailer. You need to inspect disputed discounts. There is no reliable test suite.

**Reasoning.** A seam lets you change behavior without editing the code at the point of use. Look for an existing place to select the sender. If none exists, let the caller supply it and keep the production choice unchanged. The send call is now the seam. The caller is the enabling point where the implementation is chosen. In an isolated test with delivery disabled, supply a recorder and synthetic accounts. Capture recipients and amounts just below and at the discount threshold. These characterization tests document what the job does. Use the agreed discount rule to judge whether each charge is correct.

**Check.** A renewal job reads today’s date internally. Where can a test control midnight? Supply a clock at construction and run the same account just before and after midnight in the renewal time zone.

**Evidence.** [S8] [S9] [S13]

## 03.09 · Behavior-preserving refactoring

**Should a rounding bug be fixed while extracting a calculation?**

**Decision.** Two billing paths appear to compute the same fee. One rounds each line and the other rounds the total. The team wants a common routine and has approved rounding only at the end.

**Reasoning.** Start with a case that distinguishes the paths. Using exact decimals and half-up rounding to cents, two fees of 0.005 each yield 0.02 when rounded separately and 0.01 together. Record both current results. Extract the calculations in small steps, rerunning those checks after each. In a separate fix, change the first expectation to 0.01, observe it fail and implement the approved rule. Consolidate only if both paths now represent the same policy. A reviewer can identify the step that changed bills.

**Check.** Renaming an internal parser function reveals it accepts blank records. Should the rename reject them? Preserve acceptance during the rename and review rejection as a separate behavior change.

**Evidence.** [S10] [S13]

## Sources

The scenarios, checks and recommendations are original applications. These references cover specific passages and author discussions, without implying a full review of each book.

- S1 · David L. Parnas, [On the Criteria To Be Used in Decomposing Systems into Modules](https://www.cs.lafayette.edu/~gexia/cs301/resources/parnas.html) — the indexing example and conclusion contrast processing stages with hiding decisions likely to change.
- S2 · Steve McConnell, [Code Complete, §5.3, Design Building Blocks](https://www.microsoftpressstore.com/articles/article.aspx?p=2222451&seqNum=3) — “Hide Secrets” and “Keep Coupling Loose,” including the cost of requiring an entire employee object.
- S3 · John Ousterhout and Robert C. Martin, [A Philosophy of Software Design vs. Clean Code](https://github.com/johnousterhout/aposd-vs-clean-code) — the authors explain depth and explicitly review their agreements and disagreements in “Method Length Summary” and “Comments Summary.”
- S4 · Robert C. Martin, [Clean Code, The Boy Scout Rule](https://www.informit.com/articles/article.aspx?p=1235624&seqNum=6) — splitting an oversized function as one possible small improvement.
- S5 · David Thomas and Andrew Hunt, [The Pragmatic Programmer, 20th Anniversary Edition, DRY](https://media.pragprog.com/titles/tpp20/dry.pdf) — identical validations with separate purposes and the risk of restating implementation rules in comments.
- S6 · Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides, [Design Patterns, chapter 2, Formatting](https://people.csail.mit.edu/addy/pattern/chap2.htm) — the Lexi case study separates line-breaking algorithms from document structure through a common interface.
- S7 · Alan Shalloway and James R. Trott, [Design Patterns Explained, The Strategy Pattern](https://www.informit.com/articles/article.aspx?p=1398602&seqNum=4) — algorithm selection, shared interfaces and when variation is absent.
- S8 · Michael Feathers, [Working Effectively with Legacy Code, chapter 4](https://ptgmedia.pearsoncmg.com/images/9780131177055/samplepages/0131177052.pdf#page=29) — seams and enabling points, including caller-supplied objects.
- S9 · Martin Fowler, [Legacy Seam](https://martinfowler.com/bliki/LegacySeam.html) — introducing a replaceable function and choosing it from a test.
- S10 · Martin Fowler, [Refactoring](https://martinfowler.com/books/refactoring.html) and [An Example of Preparatory Refactoring](https://martinfowler.com/articles/preparatory-refactoring-example.html) — small behavior-preserving transformations and a worked example separating restructuring from new behavior.
- S11 · Eiffel documentation, [Design by Contract, Assertions and Exceptions](https://www.eiffel.org/doc/eiffel/ET-_Design_by_Contract_%28tm%29%2C_Assertions_and_Exceptions) — caller obligations, guarantees for valid calls and invariants at operation boundaries.
- S12 · Thomas and Hunt, [The Pragmatic Programmer, tips 17 and 37](https://pragprog.com/tips/) — independence of unrelated components and verification of promises.
- S13 · Michael Feathers, [Characterization Testing](https://michaelfeathers.silvrback.com/characterization-testing) — observing actual behavior and investigating whether it is intended.
