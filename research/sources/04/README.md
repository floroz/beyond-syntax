# 04 · Correctness and verification · research notebook

Research date 15 December 2026 · GPT-6.3 Astra · High effort

The [five briefs](../../../curriculum/disciplines/04-correctness-and-verification.md) retain the sequence and intent recorded in the [prior review](../../reviews/04.md). Start with a known contract and a small input budget. Then discriminate between repairs, decide where expected results come from, challenge a generated test and finally ask whether a substitute can exhibit the failure. The common question is what observation would separate two explanations that fit the results so far.

S1–S9 are prior credits, revisited below. S10–S14 add engineering reports, vendor evidence and research. I read the specified passages online. Previews and unavailable leads are marked. The services, policies, numbers and deliberately faulty implementations in the exercises are editorial examples. The Java incidents and Excel compatibility decision have their own sources.

## 04.01 · Spend a request on a competing rule

- **S1** · Matthias Hamburg and Adam Roman, [Boundary Value Analysis According to the ISTQB Foundation Level Syllabus](https://istqb.org/wp-content/uploads/2025/10/Boundary-Value-Analysis-white-paper.pdf), syllabus v4.0 interpretation, §§1, 3–5, pp. 1–5. Table 1 treats the first invalid value as a boundary in its own right and excludes negative lengths. In table 4 two adjacent probes fail to expose two of ten wrong predicates in the authors’ example. That proportion belongs to their selected predicates.
- **S6** · Maurício Aniche, [Effective Software Testing, ch. 2](https://livebook.manning.com/book/effective-software-testing/chapter-2/), opening through §2.1 headings, partial preview. The opening recommends deriving tests from requirements. The outline places partitions before boundaries. The publisher did not expose the worked steps. The six-request ranking is mine.
- **S10** · Joshua Bloch, [Extra, Extra — Read All About It](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/), 2 June 2006, opening report, Java line 6 and following arithmetic, 2008 correction. Bloch reports a user hitting a JDK fault after roughly nine years. Adding two valid indices can exceed the signed maximum before division. The language matters, as the later C and C++ correction makes clear.

**Derivation and choice.** For nonnegative counts, the partitions are 0, 1–500 and 501 upward. Around 0 and 1 the feasible union is 0, 1, 2. Around 500 and 501 it is 499, 500, 501, 502. The original six fail to distinguish a rejection predicate of equality from one of greater than or equal to 501. Given the changed rejection path, exchange one valid interior probe for 502. Drop 2 to retain every upper probe. This leaves an isolated failure at 2 undetected. If the lower checks were also at risk, spending a seventh request might be preferable. A separate size limit upstream could hide the service behavior, so establish which layer produced the error.

The Java example adds a boundary that an input contract alone might hide. With zero-based indices, both endpoints can reach 2³⁰ in an array of length 2³⁰ + 1. At length exactly 2³⁰ the greatest sum is 2³¹ − 2. I use a reachable pair rather than treating Bloch’s rough length threshold as an exact minimum.

## 04.02 · Test whether a failure distinguishes two versions

- **S2 · B19** · Kent Beck, [Test Driven Development: By Example](https://www.informit.com/store/test-driven-development-by-example-9780321146533), Addison-Wesley, 2002, public preface, two rules and three steps. Beck allows an initial failure even at compilation and favors getting to a passing test quickly before removing duplication. That is useful when specifying a new interface. An existing defect gives us a stricter standard for the first failure.
- **S11** · René Just, Darioush Jalali, Laura Inozemtseva, Michael D. Ernst, Reid Holmes and Gordon Fraser, [Are Mutants a Valid Substitute for Real Faults in Software Testing?](https://homes.cs.washington.edu/~mernst/pubs/mutation-effectiveness-fse2014.pdf), FSE 2014, §§3.1–3.3, table 4 and fig. 8. In five Java projects the authors found a positive association between detecting deliberately changed programs and detecting real faults even after accounting for coverage. For 95 of 357 faults, tests exposing the fault detected no additional mutants. Their operators and suites constrain that finding. The study does not compare TDD with other workflows.

**Editorial inference.** Require the old handler to fail the invoice assertion with two successful calls and two committed rows. A failed connection or missing migration exercises a different explanation. If the code is already fixed, replay against the old version in isolation where feasible. A deliberate weakening probes sensitivity when the original is gone, with less certainty about the historical incident. Use A, A, B, A with identical payloads within one key retention period. Assert identities after each prefix. A final total of two could hide two As and no B. The last A defeats a one-entry cache. For overlap, this contract requires a waiting retry to succeed. On the faulty implementation, use instrumentation to verify both requests read a missing key. On the fixed implementation observe the retry queued behind the first transaction, with a bounded wait and cleanup on failure. Start the retry while the first is paused. If neither a wait nor an early completion is observed, report a setup problem. Requiring both calls to pass an internal checkpoint behind the same lock could hang. S14 motivates controlling and observing a schedule. A documented in-progress response would require a different assertion and a later replay.

## 04.03 · Learn behavior without inventing policy

- **S3 · B07** · Michael Feathers, [Working Effectively with Legacy Code, “Seams”](https://www.informit.com/articles/article.aspx?p=359417&seqNum=2), InformIT excerpt, 21 January 2005, seam definition and overridden error callback. A caller can keep its call site while a test selects different behavior elsewhere. Introducing that option can require a preliminary change. The exercise assumes a clock provider already exists.
- **S7** · Michael Feathers, [Characterization Testing](https://michaelfeathers.silvrback.com/characterization-testing), 8 August 2016, formatter assertions and closing user anecdote. Feathers records an observed result, then investigates whether surprising output matters to callers. This is practitioner guidance. One anecdote cannot establish who depends on a particular date.
- **S12** · Microsoft, [Excel incorrectly assumes that the year 1900 is a leap year](https://learn.microsoft.com/en-us/troubleshoot/microsoft-365-apps/excel/wrongly-assumes-1900-is-leap-year), “More Information,” Excel 2016 through Microsoft 365. Microsoft documents serial-date compatibility with Lotus 1-2-3, the risk of shifting existing dates and the remaining incorrect weekday results for early dates. A target importer needs its own file compatibility requirement.

**Decision.** A fixed clock only makes a result repeatable. January 31, 2025 is consistent with both candidate rules. The leap-year probe separates them. A third candidate, always returning the last day of the following month, fits both observations. Try January 15 to distinguish that from clamped month addition. Preserve the observed contract during extraction. If a documented billing promise conflicts, give that correction a separate failing example and review already scheduled renewals.

## 04.04 · Challenge both the assertion and the generator

- **S4** · Koen Claessen and John Hughes, [QuickCheck: A Lightweight Tool for Random Testing of Haskell Programs](https://www.cs.tufts.edu/~nr/cs257/archive/john-hughes/quick.pdf), ICFP 2000, §§2.3–2.4, especially “Monitoring Test Data.” In their insertion example a precondition favors short, already ordered inputs. Classifying accepted cases reveals many trivial examples. The reported frequencies describe that run.
- **S8** · Maurício Aniche, [Effective Software Testing, ch. 5](https://livebook.manning.com/book/effective-software-testing/chapter-5/), opening before the examples, partial preview. A framework looks for counterexamples to the properties the tester supplies. The introduction leaves open whether those properties capture the intended behavior.
- **S13** · Stijn de Gouw, Frank S. de Boer, Richard Bubel, Reiner Hähnle, Jurriaan Rot and Dominic Steinhöfel, [Verifying OpenJDK’s Sort Method for Generic Collections](https://pmc.ncbi.nlm.nih.gov/articles/PMC6404383/), Journal of Automated Reasoning, online 2017, §3 table 1 and discussion of listing 6, §4 opening. The merge logic failed to maintain a condition used to size a stack of pending sorted stretches. An earlier increase covered one failing size. A constructed input of 67,108,864 elements exceeded the bound of 40. The authors distinguish normal termination of a repaired implementation from proof of order and permutation. This historical failure concerns a crash, separate from the invented duplicate bug.

**Derivation.** Padding a sorted set at the front with its minimum preserves order, length and distinct values for every nonempty input. Counts change exactly when a nonminimum value repeats. Among the 27 triples over three values, 21 have duplicates and only nine expose this implementation. Choose the smaller and larger value in three ways and place the smaller value in one of three positions. Sampling all identical lists would give 100% duplicate coverage and zero failures. Capture counts before mutation. For equal-key records with separate identities, also decide whether relative order must survive. That requirement is absent for plain integers.

## 04.05 · Make overlap observable

- **S5 · B25** · Andrew Trenk and Dillon Bly, [Software Engineering at Google, ch. 13](https://abseil.io/resources/swe-book/html/ch13.html), 2020, “Fidelity” and “Fakes Should Be Tested.” They accept deliberate simplification for speed and propose running shared public behavior tests on a fake and a real implementation to catch divergence. The reservation fake can satisfy every sequential example while excluding the relevant schedule.
- **S9** · PostgreSQL Global Development Group, PostgreSQL 18, [§13.2.1, Read Committed](https://www.postgresql.org/docs/18/transaction-iso.html#XACT-READ-COMMITTED), concurrent updater paragraphs, [UPDATE, Outputs](https://www.postgresql.org/docs/18/sql-update.html) and [System Information Functions, pg_blocking_pids](https://www.postgresql.org/docs/18/functions-info.html). A conflicting updater waits. After commit the changed row must still qualify, while rollback permits the original update. A successful command can update zero rows. The blocking function identifies sessions preventing lock acquisition. An arbitrary pause establishes none of this.
- **S14** · Madanlal Musuvathi, Shaz Qadeer, Thomas Ball, Gerard Basler, Piramanayagam Arumuga Nainar and Iulian Neamtiu, [Finding and Reproducing Heisenbugs in Concurrent Programs](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/osdi2008-CHESS.pdf), OSDI 2008, introduction, table 3 and §5.4.1, fig. 2. Of 25 previously unknown bugs, 21 had shown no failure in earlier stress runs. One PLINQ use exceeded a synchronization primitive’s one-waiter assumption. A single preemption exposed a race with disposal. This motivates controlling a schedule. CHESS studied other systems and supplies no PostgreSQL guarantees.

**Test design.** Use a unique row for seat 7, initially null owner, two distinct workers, plain reads, no triggers or other writers. Both issue the same conditional update with their own owner value. In A’s open transaction check that A’s backend ID appears in the blockers for B, with a bounded wait. A timeout is a setup failure. Observe committed ownership from a fresh read and record confirmations independently.

| A’s outcome | B’s predicate | Rows B updates | Final owner | Confirmations if each committed update of one row triggers one |
| --- | --- | --- | --- | --- |
| Commit | Seat and free owner | 0 | A | A |
| Commit | Seat only | 1 | B | A and B |
| Rollback | Seat and free owner | 1 | B | B |

A reservation that locks before reading will need a different synchronization point. These predictions concern one row and one isolation level. Broader capacity rules and eventual message delivery need their own observations.

## Executable checks

I ran these standard-library Python checks on the teaching cases. They model predicates, successful sequential writes, arithmetic and a deliberately faulty sort. They exercise no application, JDK distribution or database. PostgreSQL executables were unavailable locally, so the table above is a derivation from S9.

```python
from collections import Counter
from ctypes import c_int32
from datetime import date, timedelta
from itertools import product

before = [0, 1, 2, 499, 500, 501]
after = [0, 1, 499, 500, 501, 502]
def misses(cases):
    return [n for n in cases if (1 <= n <= 500) != (n > 0 and n != 501)]
assert misses(before) == [] and misses(after) == [502]
i = 2 ** 30
assert c_int32(i + i).value // 2 == -i

def saved(mode):
    rows = []
    for key in "AABA":
        if (mode == "always" or not rows or
            (mode == "last" and key != rows[-1]) or
            (mode == "per_key" and key not in rows)):
            rows.append(key)
        yield "".join(rows)
assert list(saved("always")) == ["A", "AA", "AAB", "AABA"]
assert list(saved("first")) == ["A", "A", "A", "A"]
assert list(saved("last")) == ["A", "A", "AB", "ABA"]
assert list(saved("per_key")) == ["A", "A", "AB", "AB"]

for year, last in [(2025, 28), (2024, 29)]:
    fixed = date(year, 1, 31) + timedelta(days=28)
    month = date(year, 3, 1) - timedelta(days=1)
    assert fixed.day == 28 and month.day == last

duplicates = failures = 0
for xs in product([1, 2, 3], repeat=3):
    unique = sorted(set(xs))
    ys = [min(xs)] * (len(xs) - len(unique)) + unique
    assert ys == sorted(ys) and len(ys) == len(xs) and set(ys) == set(xs)
    different = Counter(xs) != Counter(ys)
    assert different == any(x > min(xs) and xs.count(x) > 1 for x in xs)
    duplicates += len(unique) < len(xs)
    failures += different
assert (duplicates, failures) == (21, 9)
```

## Leads and access limits

- **B04** · Steve McConnell, [Code Complete, second edition](https://www.microsoftpressstore.com/store/code-complete-9780735635074), Microsoft Press, 2004. Rechecked the publisher’s description and sought an author or publisher excerpt of “Developer Testing.” No usable chapter text surfaced. Retained as an inherited reading lead only.
- **JDK reports** · OpenJDK, [JDK-5045582](https://bugs.openjdk.org/browse/JDK-5045582) and [JDK-8072909](https://bugs.openjdk.org/browse/JDK-8072909), also sought through Oracle’s [binary search](https://bugs.java.com/bugdatabase/view_bug.do?bug_id=5045582) and [TimSort](https://bugs.java.com/bugdatabase/view_bug.do?bug_id=JDK-8072909) mirrors. No readable issue text. The attempted [OpenJDK TimSortStackSize2 test path](https://raw.githubusercontent.com/openjdk/jdk/master/test/jdk/java/util/Arrays/TimSortStackSize2.java) also yielded no text. I used S10 and S13 for the historical failures. No claims about current releases follow.
- **Alternative versions** · Just et al., [technical report](https://homes.cs.washington.edu/~rjust/publ/mutants_real_faults_tr_2014.pdf), and de Gouw et al., [earlier conference paper](https://ir.cwi.nl/pub/23709), surfaced during discovery. I selected the conference version S11 and extended journal article S13 respectively. I did not count the alternatives as independent evidence.
