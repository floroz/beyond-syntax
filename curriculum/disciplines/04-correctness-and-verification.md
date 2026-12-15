# 04 · Correctness and verification

Name a plausible mistake that would pass your test. What would you have to change about the input, the observation or the conditions to expose it?

## 04.01 · Boundary value analysis

**Which six requests would you send to check a batch limit?**

**Decision.** A service accepts 1 through 500 records inclusive. A teammate suggests 0, 1, 2, 499, 500 and 501. Only the check for oversized batches changed.

**Reasoning.** Rejecting only sizes equal to 501 passes all six tests while accepting larger batches. Trade 2 for 502 to keep every probe near the changed limit. Use prefixes of one list of valid, distinct records in isolated runs. Expect the service itself to reject 0, 501 and 502 for size and accept 1, 499 and 500. Keeping 500 exposes a strict upper bound. Testing the four edges (0, 1, 500, 501) and every feasible neighbor would take seven requests.

**Check.** The JDK once computed a binary search midpoint as `(low + high) / 2`. Which boundary matters? With both indices at `2³⁰`, the sum overflows a signed 32-bit integer before division. The midpoint should still be `2³⁰`.

**Evidence.** [S1] [S6] [S10] · [Notes](../../research/sources/04/README.md#0401--spend-a-request-on-a-competing-rule)

## 04.02 · Test-driven development

**Would your regression test have caught the duplicate invoice?**

**Decision.** Each key should create one invoice. Identical retries must succeed, waiting if the first call is unfinished. Customers report duplicates. Should you reorganize storage first?

**Reasoning.** Before editing, submit A twice in sequence to empty storage. Require two successes and one invoice for A. Verify the faulty handler saves two. A connection error tells you nothing about duplication. Make the smallest change that passes. Try B with the same payload. A blanket ban on later requests fails here. Replay A. Remembering only the last key creates a third invoice. Require exactly one A and one B after each of those last two calls. Then refactor.

**Check.** For a concurrent retry, verify that both calls saw A absent on the faulty handler. After repair, pause the first before committing. Observe the retry waiting, then release the first. Expect two successes and one committed A. Bound the wait so a broken test cannot hang.

**Evidence.** [S2] [S11] [S14] · [Notes](../../research/sources/04/README.md#0402--test-whether-a-failure-distinguishes-two-versions)

## 04.03 · Characterization testing and seams

**Should a surprising renewal date survive a refactor?**

**Decision.** You’re extracting an undocumented renewal calculation. On January 31, 2025 it returns February 28. A teammate proposes replacing it with a fixed 28-day interval.

**Reasoning.** Adding a calendar month and stopping at month-end gives the same answer. Use the clock as a seam, a way to supply a date without editing the calculation. Hold the time zone fixed. Suppose January 31, 2024 returns February 29. Adding 28 days gives February 28. But always returning the next month’s last day still fits both observations. Try January 15. Record what happens before extraction and check that it stays the same. Ask which rule customers were promised before changing it.

**Check.** A spreadsheet importer reproduces Excel’s fictitious leap day in 1900. Should you correct it? Compare existing imports just before, on and after that date. Microsoft retained the anomaly for compatibility. Correcting calendar arithmetic could shift imported dates.

**Evidence.** [S3] [S7] [S12] · [Notes](../../research/sources/04/README.md#0403--learn-behavior-without-inventing-policy)

## 04.04 · Property-based testing

**Why did thousands of generated lists miss a lost reading?**

**Decision.** A sort must retain duplicate readings. Every result is ordered, has the original length and contains the same distinct integers. Should you run more examples?

**Reasoning.** Consider a sort that removes duplicates and restores length by repeating the minimum. It turns `[2, 2, 1]` into `[1, 1, 2]` and passes all three checks. Count each value before calling the sort in case it mutates the input. Require identical counts and nondecreasing order. Even that check passes if only the minimum repeats. Of the 27 triples over 1, 2 and 3, 21 have duplicates but only nine expose this bug. Measure how often the generator repeats a value above the minimum.

**Check.** A merge sort crashes on a particular sequence of already sorted stretches. What should vary? Vary their lengths and put a drop between stretches so they stay distinct. Check for normal completion too. A constructed sequence exposed just such a defect in Java’s TimSort.

**Evidence.** [S4] [S8] [S13] · [Notes](../../research/sources/04/README.md#0404--challenge-both-the-assertion-and-the-generator)

## 04.05 · Test doubles and fidelity

**Can one occupied seat hide two successful reservations?**

**Decision.** A fake repository runs reservations one at a time. Each worker reads the seat, then tries to claim it if free. Is starting PostgreSQL 18 worth the delay?

**Reasoning.** Keep the fake for sold-out responses. Test overlap with two connections at Read Committed. In separate transactions, A and B both read seat 7 as free. A claims it and pauses before commit. Start B’s update. Verify A appears in `pg_blocking_pids` for B. Observe confirmations outside both transactions. None should arrive yet.

Commit A. PostgreSQL rechecks B’s `WHERE seat_id = 7 AND owner IS NULL`. Expect zero rows updated by B. Commit B and verify A owns the seat and only A got confirmation. Drop the owner condition and B can overwrite A. The occupied count stays one.

**Check.** What if A rolls back? A must never receive confirmation. B should update one row and receive confirmation after commit. This catches a handler that announces success before commit.

**Evidence.** [S5] [S9] [S14] · [Notes](../../research/sources/04/README.md#0405--make-overlap-observable)

## Sources

The service contracts, sample data, budgets and test choices are invented. The JDK, Excel and TimSort cases are documented. The [research notebook](../../research/sources/04/README.md) records the evidence, limits and executable checks.

- S1 · Matthias Hamburg and Adam Roman, [Boundary Value Analysis According to the ISTQB Foundation Level Syllabus](https://istqb.org/wp-content/uploads/2025/10/Boundary-Value-Analysis-white-paper.pdf), §§1, 3–5, tables 1 and 4.
- S2 · Kent Beck, [Test Driven Development: By Example](https://www.informit.com/store/test-driven-development-by-example-9780321146533), preface, the two rules and the red, green, refactor cycle.
- S3 · Michael Feathers, [Working Effectively with Legacy Code](https://www.informit.com/articles/article.aspx?p=359417&seqNum=2), “Seams,” definition and override example.
- S4 · Koen Claessen and John Hughes, [QuickCheck](https://www.cs.tufts.edu/~nr/cs257/archive/john-hughes/quick.pdf), §2.4, “Monitoring Test Data.”
- S5 · Andrew Trenk and Dillon Bly, [Software Engineering at Google](https://abseil.io/resources/swe-book/html/ch13.html), ch. 13, “Fidelity” and “Fakes Should Be Tested.”
- S6 · Maurício Aniche, [Effective Software Testing](https://livebook.manning.com/book/effective-software-testing/chapter-2/), ch. 2 opening and §§2.1.3–4 headings, preview.
- S7 · Michael Feathers, [Characterization Testing](https://michaelfeathers.silvrback.com/characterization-testing), formatter example and closing discussion.
- S8 · Maurício Aniche, [Effective Software Testing](https://livebook.manning.com/book/effective-software-testing/chapter-5/), ch. 5 opening, preview.
- S9 · PostgreSQL Global Development Group, PostgreSQL 18, [§13.2.1](https://www.postgresql.org/docs/18/transaction-iso.html#XACT-READ-COMMITTED), [UPDATE, Outputs](https://www.postgresql.org/docs/18/sql-update.html) and [session information, pg_blocking_pids](https://www.postgresql.org/docs/18/functions-info.html).
- S10 · Joshua Bloch, [Nearly All Binary Searches and Mergesorts Are Broken](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/), Java listing, line 6 and analysis.
- S11 · René Just et al., [Are Mutants a Valid Substitute for Real Faults in Software Testing?](https://homes.cs.washington.edu/~mernst/pubs/mutation-effectiveness-fse2014.pdf), §§3.1–3.3, table 4.
- S12 · Microsoft, [Excel incorrectly assumes that the year 1900 is a leap year](https://learn.microsoft.com/en-us/troubleshoot/microsoft-365-apps/excel/wrongly-assumes-1900-is-leap-year), “More Information.”
- S13 · Stijn de Gouw et al., [Verifying OpenJDK’s Sort Method for Generic Collections](https://pmc.ncbi.nlm.nih.gov/articles/PMC6404383/), §3, table 1 and listing 6.
- S14 · Madanlal Musuvathi et al., [Finding and Reproducing Heisenbugs in Concurrent Programs](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/osdi2008-CHESS.pdf), table 3 and §5.4.1.
