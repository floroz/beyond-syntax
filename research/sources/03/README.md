# 03 · Software design research notebook

Researched 15 December 2026 with GPT-6.3 Astra, high reasoning effort. This notebook accompanies the [nine lesson briefs](../../../curriculum/disciplines/03-software-design.md). The [earlier review](../../reviews/03.md) describes the previous evidence base. I revisited its credits, recorded a replacement for one unavailable page and sought implementation cases that could change the decision.

## Editorial judgment

An engineer should be able to predict the effect of replacing one routine, changing one rule or imposing one new obligation. The dangerous mistake can go either way. A file layout leaks too far when every job knows it. A common helper hides too much when it combines policies that should change independently. A selection routine hides a real contract change if it quietly starts withholding work.

I kept the order. The first three lessons locate decisions in a module, in a function and across apparently identical code. The middle three establish what clients can promise, what they must tolerate and whether a replacement is legal. The last three expose dependencies and then separate observing old behavior from authorizing new behavior. The final rounding example revisits the shared-policy question from 03.03.

No additional lesson proposed. Substitutability earns a concrete failure in 03.06. Compatibility constrains 03.07. Side effects constrain comparison in 03.08–09. Each changes the decision already under examination. The reservation case assumes one indivisible operation. Implementing the lock or transaction is outside this investigation.

## Decisions and counterexamples

### 03.01 · A parser may already have the right boundary

S1’s strongest counterexample is Parnas finding an unnecessary ordering promise in his own improved design. S2 suggests hiding a choice likely to vary. S14 deliberately draws a general CSV library’s boundary before field interpretation. A new supplier convention is a poor reason to push interpretation into that library.

I added a second boundary. Split the old row into Rome and a dash, the new one into an empty field and Rome. Applying their respective maps gives the same city and absent account. A record with an invalid account must still be distinguishable if one consumer counts corrupt records. Withheld information is a change in meaning. A consumer that treats it differently must be able to see it. Which distinctions matter depends on the supplier agreement and the jobs. The status report check asks who owns the next decision after decoding.

### 03.02 · Test the extraction against a character that does two jobs

S4 gives a plausible motive for a small cleanup. S3 records a real difference over the value of naming parts when understanding them still requires their neighbors. S15 provides a third design to inspect. One routine owns transitions and a helper can manipulate shared storage without owning any quote transitions. Shared state alone therefore makes a poor veto on extraction.

The example uses a dialect with backslash escaping. From inside the field, backslash enters escape state. A quote in that state contributes a character and returns the scanner to quoted state. The first comma is ordinary data. The next unescaped quote closes the quoted content. The second comma separates fields. Expected values are `a",b` and `c`. With two literal backslashes the escape applies to the second slash and the trace changes. Checking the actual Markdown example exposed this transcription error during drafting. An extraction that consumes a whole escape and returns the next position is a viable counterproposal. No source establishes a best function length.

### 03.03 · One bad abstraction and one missing abstraction can coexist

Read literally as a ban on repeated text, DRY would combine trial and draft policies. S5 already rebuts that interpretation. S16 adds what to do when the combined abstraction exists. Reconstruct each caller’s branch and see what remains common. This is a diagnostic technique. A flag that expresses a genuine policy option can be legitimate.

Let `t` be the comparison instant and `e` the agreed expiry. At `t = e` the predicates `t <= e` and `t >= e` both hold. The end instant is the first instant without access. Expired means `t >= e` and allowed means `t < e`. Reusing one predicate makes them complements for the same inputs. Real jobs sampled at different times can still disagree. Duration arithmetic might be reusable independently of the policies. Separate external terms, even ones that happen to yield the same formatted number, supply the transfer test.

### 03.04 · A precondition has to be in the caller’s power

S11’s account example makes sufficient balance a caller obligation. It offers an instructive counterproposal to the lesson. S17 documents why capacity inspection can fail to predict insertion and offers different failure contracts. An invalid element and a full queue have different meanings. The queue documentation guarantees atomic queue operations, with qualifications for bulk methods. It makes no promise about an inventory system.

I assumed two valid requests and no replenishment. Two snapshots can each show five. In either serial order the first successful deduction leaves two and the second request cannot take three. A shortage must leave the count unchanged. A validated quantity and a combined check and deduction address different problems. An exclusive lock covering all stock writers restores the possibility of a sufficient-stock precondition on an inner helper. S12 supports making obligations explicit. It cannot determine the shortage policy.

### 03.05 · An implementation can pass its own tests and teach the wrong contract

S3 records disagreement over internal documentation. S5 gives a reason to remove a narration of the loop. I replaced an invented stream protocol with S18’s published Go interface. S19 supplies two real readers with the same signature and different behavior.

Take a fresh three-byte input and a buffer of length five. The byte reader copies three bytes and returns the zero value for the error. Only the next call encounters exhaustion. The test wrapper reads ahead and can report the final error in the same call as those bytes. The two loops produce either three and three bytes if data is processed first, or three and zero if the error is handled first by exiting. No implementation detail should become an extra client guarantee. For a fixed-width header, `ReadFull` promises an error on a short result. EOF after a partial header becomes `ErrUnexpectedEOF`. A signature that rules out combined data and errors would be a different design. Following the source paths establishes the Go trace here. No Go executable was available for a runtime check.

### 03.06 · The outcome set matters as much as the signature

S6 varies line-breaking quality and cost under a common task. S7 notes that making algorithms interchangeable can put new demands on the context. S20 shows a deployed project’s design in which filtering, scoring and waiting occupy distinct places. Kubernetes scores nodes for a Pod. Our jobs, tie rules and batch sizes are invented.

A nonempty candidate set of two jobs has two permissible single-job results. A decision to wait is outside that set. A set of three dispatched jobs would also fall outside it. One could deliberately widen the contract and change every caller to handle waiting and groups. Keeping the ranking function narrow is a judgment based on independently useful single-job policies. Merely changing a coefficient should usually leave those callers alone.

### 03.07 · Count the facts a caller must manufacture

S2’s employee example challenges a simplistic reading of its own connection-count heuristic. S12 supplies the goal of independent change. S21 gives a reason to retain a broad object at a public boundary. The lifetime of the context fits a request, and adding a parameter to an established call would have broken compatibility.

The dummy token fixes setup today. A second caller still has to construct the request and guess which fields can be fake. The proposed calculation requires only facts that affect the result. A required audit event belongs to the issuing operation’s success conditions, even when arithmetic can be tested independently. The proposed failure test does not establish durable atomicity or recovery after a crash. Those need an explicit persistence protocol.

### 03.08 · Find the choice that is already available

S8 distinguishes the place behavior varies from the place someone selects a variant. S9 makes the cost of changing a long chain of signatures visible. S22 supplies a working backend replacement with a scope limit. Check whether each delivery path uses Django’s selected backend before trusting its outbox. The direct vendor path is a hypothetical bypass. Keep delivery disabled independently during investigation.

A recorder should observe the destination and final amount rather than predict an internal sequence of method calls. At 99.99 and 100, a difference can expose an inclusive threshold. Add 100.01 to distinguish an exclusive cutoff from an inactive discount. There is deliberately no promised discount amount because the actual rule is under investigation. S13 supports preserving the observations until the governing offer is known. A test clock returning successive instants can reveal an inconsistent date even when a single frozen instant would hide it.

### 03.09 · A counterexample in each direction

S10 separates preparation from a change in outcome. S13 explains why an observed rule can matter even if a team considers it a defect. S23 makes parallel comparison more precise. Comparing return values can be useful, but executing a second writer can create an additional effect even if its return value is ignored. This is an argument for comparing isolated calculations with identical inputs. It does not require adopting a production experiment framework.

| Two identical fees | Each rounded to cents | Rounded lines summed | Exact sum rounded | First path minus second |
| --- | --- | --- | --- | --- |
| 0.005 each | 0.01 | 0.02 | 0.01 | +0.01 |
| 0.004 each | 0.00 | 0.00 | 0.01 | −0.01 |

The second row defeats a patch that always subtracts a cent. These are exact decimal inputs with positive half-up rounding, checked with Python’s `Decimal.quantize`. There is no claim that one rule is universally correct. The hypothetical approval covers new bills. Reproducing past bills can require preserving the old calculation or its original stored results.

## Passage register

The following entries identify what was actually inspected. Public sections, samples, code and author commentary are partial readings. B01–B07 are the assigned reading-list IDs. S1–S13 preserve the earlier local credit numbers. S11 identifies the accessible replacement in the lesson. Web documentation without a release tag was read on the research date. Named functions and headings are more stable than web line numbers.

### S1 · Change and ordering

David L. Parnas, [On the Criteria To Be Used in Decomposing Systems into Modules](https://www.cs.lafayette.edu/~gexia/cs301/resources/parnas.html), KWIC change analysis and “Improvement in Circular Shift Module”.

December 1972, Communications of the ACM 15(12), pp. 1053–1058. Read the university-hosted transcription, especially changes 2–5, the circular shift correction and conclusion. One design spreads storage choices across processing stages. The revised design can change the storage representation locally, yet prescribing the order of shifts still disallows a useful implementation. A worked design argument with its own correction, without comparative productivity measurements.

### S2 · Connections and flexibility

Steve McConnell, [Code Complete, §5.3](https://www.microsoftpressstore.com/articles/article.aspx?p=2222451&seqNum=3), “Hide Secrets” and “Keep Coupling Loose”, especially “Flexibility”.

B04, second edition, 2004. Read the publisher’s chapter excerpt. A secret may be a construction decision. Under “Flexibility” the vacation lookup wants just hiring date and classification. An employee object looks like one connection, yet another caller must reconstruct it from partial information. McConnell’s size criterion has to be read together with his flexibility criterion. This does not imply unpacking every cohesive value.

### S3 · Decomposition and comments

John Ousterhout and Robert C. Martin, [A Philosophy of Software Design vs. Clean Code](https://github.com/johnousterhout/aposd-vs-clean-code), “Method Length Summary” and “Comments Summary”.

B01 and B03, authors’ exchange held September 2024–February 2025. Read the opening account of method depth, the PrimeGenerator discussion and both summaries with the authors’ responses. They agree that excessive splitting occurs and differ on how much naming can compensate for entanglement. Both accept public interface documentation. They judge stale comments and missing internal explanations differently. Direct evidence of their views on the books, including Clean Code first edition. I did not independently verify every book quotation or review either full book.

### S4 · Small cleanups

Robert C. Martin, [Clean Code](https://www.informit.com/articles/article.aspx?p=1235624&seqNum=6), chapter 1, “The Boy Scout Rule”.

B03, publisher excerpt dated 19 August 2008. The short section proposes improving code on ordinary visits. Breaking up an overgrown function is one example alongside renaming and simplifying a condition. This passage alone supplies no numerical threshold. I used S3 for Martin’s more precise position.

### S5 · Knowledge and documentation

David Thomas and Andrew Hunt, [The Pragmatic Programmer, DRY](https://media.pragprog.com/titles/tpp20/dry.pdf), PDF pp. 9–10, independent validations and documentation.

B02, 20th anniversary edition, publisher sample. Read the DRY discussion, PDF pp. 6–7 and 9–10, including “Not All Code Duplication is Knowledge Duplication” and “Duplication in Documentation”. Two validations can have unrelated reasons to change despite matching implementations. A prose copy of fee logic can diverge from code. Neither example settles whether callers need documentation of invisible guarantees.

### S6 · Alternative layouts

Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides, [Design Patterns](https://people.csail.mit.edu/addy/pattern/chap2.htm), chapter 2, “Compositor and Composition”, table 2.2.

B06, chapter 2 of the original Design Patterns, university-hosted HTML. Read “Encapsulating the Formatting Algorithm” and “Compositor and Composition”, table 2.2 and text around figures 2.5–2.6. A document delegates layout to a selected compositor. A fast pass and a more considered algorithm both construct layout, despite different costs. This supports a shared task, without requiring the example scheduler to use classes or a particular tie rule.

### S7 · The cost of variation

Alan Shalloway and James R. Trott, [Design Patterns Explained](https://www.informit.com/articles/article.aspx?p=1398602&seqNum=4), “The Strategy Pattern”, problem and consequences.

Publisher excerpt, 23 November 2009. Read “The Strategy Pattern”, the principles and the table from intent through implementation. Algorithm choice can be separated from use. A fixed rule may not warrant the machinery, and a common interface may force additional interaction with the surrounding object. Practitioner guidance. The claim that switches can disappear does not eliminate the need to select an implementation somewhere.

### S8 · Seams and enabling points

Michael Feathers, [Working Effectively with Legacy Code](https://ptgmedia.pearsoncmg.com/images/9780131177055/samplepages/0131177052.pdf#page=36), chapter 4, pp. 36, 41–42.

B07, 2005 copyright, Pearson sample chapter 4. Read the definitions on p. 36, the object seam discussion on pp. 41–42 and the comparison of other seam types around pp. 38–44. Moving the creation of a collaborating object outside a routine can turn a fixed call into a selectable one. Build configuration can also be the enabling point. The text does not promise that any particular test is isolated from live services.

### S9 · Parameters and locators

Martin Fowler, [Legacy Seam](https://martinfowler.com/bliki/LegacySeam.html), shipping function and locator alternatives.

4 January 2024. Read the worked shipping example from the original hardwired calculation through the function argument and service locator alternatives. A one-time edit can make many later substitutions possible. The locator example addresses the cost of threading an argument through existing callers. It does not show that global overrides are safe in concurrent tests.

### S10 · Preparation and new behavior

Martin Fowler, [Refactoring](https://martinfowler.com/books/refactoring.html), opening definition, and [An Example of Preparatory Refactoring](https://martinfowler.com/articles/preparatory-refactoring-example.html), “The Two Hats”.

B05. Read the author’s second-edition overview, identifying the late-2018 release, and the 5 January 2015 worked article, particularly “Adding a highlight range” and “The Two Hats”. In the example a new operation initially preserves its input, allowing preparatory steps to be checked before markup changes. This is a distinction between kinds of changes. Separate commits are one way to expose that distinction. No claim of full book access.

### S11 · Obligations and guarantees

Eiffel Software, [Design by Contract and Assertions](https://www.eiffel.org/doc/eiffel/I2E-_Design_by_Contract_and_Assertions), “The role of assertions”, `ACCOUNT.withdraw`.

Read the alternate official I2E text under “The role of assertions” and “Creation procedures”. The account example limits withdrawal relative to the minimum balance, expresses a change from the entry balance and requires a valid initial balance. The client must establish the precondition. The supplier owes the result and a restored invariant. The previously credited [Eiffel Tutorial, Design by Contract, Assertions and Exceptions](https://www.eiffel.org/doc/eiffel/ET-_Design_by_Contract_%28tm%29%2C_Assertions_and_Exceptions) could not be opened directly, including on retry through its search reference. I used the accessible official chapter for evidence. Other search results were discovery leads only.

### S12 · Independence and promises

David Thomas and Andrew Hunt, [The Pragmatic Programmer tips](https://pragprog.com/tips/), tips 17 and 37.

B02, public publisher tip list for the anniversary edition. Read tip 17, p. 40, and tip 37, p. 107. These recommend limiting interactions between unrelated components and checking explicitly stated promises. They are summaries. S2 and S11 carry the more specific design arguments.

### S13 · Characterization

Michael Feathers, [Characterization Testing](https://michaelfeathers.silvrback.com/characterization-testing), text conversion example and closing user report.

8 August 2016. Read the formatText investigation and the concluding anecdote. A deliberately uninformed expectation reveals what output the function actually produces. A passing characterization still leaves intent open. The author describes users relying on a removed behavior. That anecdote motivates asking about dependence without showing how often it happens.

### S14 · Parser scope

Kevin Altis and coauthors, [PEP 305, CSV File API](https://peps.python.org/pep-0305/), “Application Domain”.

Kevin Altis, Dave Cole, Andrew McNamara, Skip Montanaro and Cliff Wells, 26 January 2003. Read “Application Domain”, including the range of possible meanings of a numeric-looking field, and the discussion of dialect parameters. Parsing tabular syntax was deliberately scoped separately from interpreting data. This is historical design intent. It is not a guarantee about every conversion option in present Python readers.

### S15 · CSV state machine

CPython contributors, [\_csv.c, v3.13.0](https://github.com/python/cpython/blob/v3.13.0/Modules/_csv.c#L658-L805), `parse_add_char` and `parse_process_char`.

Read the [tagged source text](https://raw.githubusercontent.com/python/cpython/v3.13.0/Modules/_csv.c), lines 658–671 and 764–805. The append operation checks field length and grows storage. The scanner branches on quote and escape states. The escape branch appends the next character then returns to quoted state. This is an existence example for cohesive extraction. The teaching trace specifies a backslash escape explicitly, independent of Python’s default dialect.

### S16 · Undoing a premature abstraction

Sandi Metz, [The Wrong Abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction), parameter proliferation and three recovery steps.

20 January 2016. Read the numbered history of a shared abstraction, the later parameter and branch additions, and the three-step recovery near the end. Inlining can reveal how little code is truly common once each caller’s conditions are resolved. This is a practitioner’s recovery heuristic for the wrong abstraction. It need not conflict with S5’s account of shared intent.

### S17 · Capacity and insertion

Oracle, [Java SE 21 BlockingQueue](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/BlockingQueue.html), `offer(E)` and `remainingCapacity()`.

Java SE 21 API contract. Read the class-level operation table and concurrency paragraph and the method details for add, offer and remainingCapacity. An unavailable slot can produce an exception or an ordinary false result depending on the operation. Null elements are prohibited. A concurrent change can invalidate a capacity snapshot. The application-specific positive quantity type and shortage result are editorial choices.

### S18 · The reader contract

Go authors, [io package source](https://go.dev/src/io/io.go), `Reader` and `ReadFull`.

Read io.go lines 57–83 and 323–355. The interface permits a final error with data or on the following call, and permits short reads. ReadFull delegates to ReadAtLeast, with a specific result for partial exhaustion. These are documented Go semantics. They should not be assumed for an arbitrary stream library.

### S19 · Two concrete readers

Go authors, [bytes.Reader.Read](https://go.dev/src/bytes/reader.go#L39) and [iotest.DataErrReader](https://go.dev/src/testing/iotest/reader.go#L42), final read paths.

The managing editor also checked the [archived Go 1.23.0 interface and both implementations](../text/go-reader.txt), which allow the same two traces. Read bytes/reader.go lines 38–47 and testing/iotest/reader.go lines 42–71. One reader checks exhaustion before copying. The wrapper buffers input and checks for a following error before returning the final data. These are two concrete implementations of the alternatives in S18. The first call’s outcome depends on buffer size and source. The specified three-byte case fixes both.

### S20 · Ranking and permission

Kubernetes authors, [Scheduling Framework](https://kubernetes.io/docs/concepts/scheduling-eviction/scheduling-framework/), “Filter”, “Score” and “Permit”.

Read the official framework documentation sections “Filter”, “Score”, “Reserve” and “Permit”. Filtering removes infeasible nodes. Scores rank feasible nodes and can be combined. Permission to bind can be approved, denied or delayed subject to a timeout. These are separate extension points. The documentation does not describe the invented batch policy or prove this organization optimal.

### S21 · Compatibility and lifetime

Jean Barkhuysen and Matt T. Proud, [Contexts and structs](https://go.dev/blog/context-and-structs), `Worker` and the compatibility exception for `net/http`.

24 February 2021. Read “Storing context in structs leads to confusion” and “Exception to the rule” on backward compatibility. A worker holding one context can prevent independently cancelling two calls. The authors first consider a second method that accepts a context. The HTTP client retained the established Do signature by associating the context with a request. The exception depends on request lifetime and existing callers. It does not make the entire request a necessary input to unrelated arithmetic.

### S22 · Mail backend substitution

Django Software Foundation, [Testing tools, Django 5.2](https://docs.djangoproject.com/en/5.2/topics/testing/tools/#email-services), “Email services”.

Django 5.2 documentation. Read “Email services” and “Emptying the test outbox”. The test runner substitutes the mail backend and exposes messages as a list when the local-memory backend is used. Django TestCase support clears it for tests. The scope is mail routed through this mechanism. The documentation explicitly excludes unrelated senders.

### S23 · Limits of comparison

GitHub, [Scientist](https://github.com/github/scientist#designing-an-experiment), “How do I science?” and “Designing an experiment”.

Read the GitHub project README’s control and candidate example, “Designing an experiment” and “Noise and error rates”. An enabled comparison can execute two paths in randomized sequential order, compare observations and return the control outcome. The candidate can be skipped. Mutable data can create mismatches and a candidate with effects can change the world. The maintainers recommend read-only experiments. The example uses this limit, without prescribing a library or a live experiment.
