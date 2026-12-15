# What makes a software principle worth carrying between jobs?

*Independent return from [principles](README.md#assignment-to-principles), GPT-6.3 Astra High, 15 December 2026.*

A developer making GOV.UK’s search filters accessible faced an unusually clear choice. Search results changed away from the checkbox a visitor had just selected. Announcing the entire replacement list would make the change audible, at considerable cost to someone trying several filters. Announcing just the count seemed better. But the template system replaced the very element that needed to persist for the announcement to work.

The developer could split the template, or maintain a second, visually hidden count outside it. She shipped the second option, knowing that someone using both sight and speech might encounter two different reading orders. She planned to observe the result and reverse the change if it made the experience worse. [Alice Bartlett’s account, 2014](https://technology.blog.gov.uk/2014/08/14/improving-accessibility-on-gov-uk-search/)

What should another engineer take away? A rule to avoid duplicate state would have rejected the chosen solution. A rule to use native accessibility features would have left the actual update problem unsolved. A rule to ship the simplest reversible fix says little about *whose* experience must be checked.

What travels well is a more demanding question. **Which differences must survive the journey from one part of a system to another, for which people, and at what cost?** A change in the set of results, a change in its size, and a change a person can recognize are three different events. The distinctions matter even when the data and code are correct.

## Basis for selection

I consider a principle foundational when it meets four tests.

1. It identifies a mechanism that persists as languages, libraries and organizations change.
2. It rules out a plausible choice *before* a costly result is visible, or identifies a short investigation that separates plausible choices.
3. It applies outside the setting that first suggested it, with assumptions that can be inspected.
4. It has a boundary. The engineer can identify a case in which taking its usual advice would be wasteful or harmful.

These tests favor ideas that explain why competent people following familiar practices reach poor outcomes. I found six worth retaining. This is an editorial judgment from selected cases, without a representative survey of engineering work.

| Principle | Decision it changes | Evidence that should change the choice |
|---|---|---|
| A representation determines which distinctions remain possible | What to identify, store, transmit, announce or discard | Two legitimate situations look identical but require different responses, or an unused distinction imposes a real burden |
| Correctness depends on combinations of actions | Which operations may proceed independently and what must be checked together | A pair of valid actions can combine into an invalid state, or an important class of actions demonstrably cannot do so |
| Lifetime and identity govern what a reference means | What may be shared, captured, cached, retried or upgraded | A consumer survives its producer, observes a later value, or depends on deliberate sharing |
| Cost depends on where work occurs and how fast it accumulates | Whether to batch, queue, parallelize, defer, reject or simplify | The dominant cost moves, the arrival rate catches the completion rate, or another participant absorbs the delay |
| Authority has a scope, a duration and a subject | What a successful interaction permits next | A grant reaches a party or action the person did not reasonably authorize, or necessary work becomes impracticable |
| The process that produces evidence can change the conclusion | Whether to trust a test, metric, incident estimate or apparent improvement | A plausible failure changes who or what gets observed, or the result reverses under a better comparison |

The first three primarily constrain possible behavior. The fourth concerns feasible behavior. The fifth concerns permissible behavior. The last concerns the confidence warranted in a decision. A system can pass any five of those tests and still fail the sixth.

## 1. A representation determines which distinctions remain possible

### Observations and choices

The GOV.UK search account supplies an example in which discarding information can improve access. A user changing filters needs prompt evidence that the operation had an effect and a way to inspect its outcome. Repeating every result makes that evidence expensive to obtain. The team chose a summary and retained a separately navigable result list. The most serious competing implementation, splitting the template around a single persistent count, would have eliminated the mismatch in reading order at the cost of changing more code. [Bartlett](https://technology.blog.gov.uk/2014/08/14/improving-accessibility-on-gov-uk-search/)

A second GOV.UK team found a different problem. A browser’s enlarged radio control resembled a checkbox closely enough to confuse people about how many answers they could give. The team drew replacement controls while retaining the underlying native input. Tests then found that one version of speech-recognition software could select the input, while another could not when it was tiny or offscreen. Transparency preserved an interaction that the other hiding techniques lost. The team retained native controls as a fallback and expressed willingness to switch back if browser behavior improved. [Robin Whittleton, 2016](https://technology.blog.gov.uk/2016/12/13/improving-forms-with-new-radios-and-checkboxes/)

A service API presents the same reasoning problem. Amazon reports that matching all request parameters can reasonably identify a repeated request in some domains, yet two identical machine launches might be intentional. Its preferred contract lets the caller identify an operation independently of its parameters. The service assumes additional work to distinguish retries from fresh requests and to retain that distinction for a useful interval. [Malcolm Featonby](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

### Derivation

Let `r(x)` encode a situation and `d(x)` denote the action required by the contract. If two admissible situations `x` and `y` satisfy `r(x) = r(y)` while `d(x) ≠ d(y)`, no function of `r` alone can always choose correctly. The same input would have to yield two different answers.

This is a small impossibility argument. It does not require estimating failure frequency. It does require knowing that both situations are legitimate and identifying which information remains available outside the representation. A follow-up question, a durable operation identifier or a second observable channel can change the result.

### Illustrations and judgment

- Two different result lists may contain 19 items each. A count is useful feedback, but a count alone cannot identify the new contents. If repeated filtering reveals silent changes when the count stays fixed, announce completion or a meaningful change summary and preserve access to the actual results.
- A single field can preserve the name someone supplied for correspondence. It cannot reliably recover every component a later identity-matching procedure might require. GOV.UK’s [names guidance](https://design-system.service.gov.uk/patterns/names/) explicitly describes this compromise. Establish the need for the components before imposing a rigid schema on everyone.
- An API returning an “already exists” error may prevent a second creation while leaving the caller unable to tell whether its own request succeeded. The information needed for a correct next action exceeds the information needed to suppress a duplicate.

I would keep a second representation only when its specific benefit outweighs the synchronization and interpretation burden. In search, evidence that people using multiple modes encounter a different order or stale counts would justify the template change. In a creation API, a durable natural identifier with a reliable read-back operation may remove the need for a separate request ledger.

**Cost of omission.** Engineers spend effort improving parsers, retries or visual fidelity after the system has already lost the fact required to decide correctly. Users supply invented data, repeat actions or depend on support staff to reconstruct intent.

**Boundary.** Preserving every distinction increases collection, retention and comprehension costs. Some distinctions should be discarded deliberately. The unresolved value question is which differences people are entitled to keep private, covered in section 5.

## 2. Correctness depends on combinations of actions

### Observations and choices

Figma wanted moving a layer to preserve its identity so a concurrent color edit would survive. It also wanted concurrent moves to leave one copy. Storing the parent on the child satisfied both goals more directly than deleting and recreating the object. It left a separate problem. Two people could each make a legal move, putting A inside B and B inside A. The combined document would contain a cycle.

In its 2019 account Figma used the server to reject a move that would introduce a cycle. Clients remained responsive by predicting changes locally. A short-lived disagreement could make objects disappear until the server’s rejection arrived. Figma considered local cycle repair and judged the rare temporary disappearance preferable to introducing that complexity. The frequency is the author’s assessment. The account gives no rate or user-impact study. [Evan Wallace](https://www.figma.com/blog/how-figmas-multiplayer-technology-works/)

The best competing design within those constraints was to preserve a valid local view during disagreement, perhaps by keeping one object at its last acknowledged location while showing a pending move. That would make the temporary uncertainty visible. It would also require rules for interacting with a pending object, handling rejection, and preventing the display from implying that an unconfirmed move was final. This is my alternative, not a reported Figma experiment.

### Guarantee and counterevidence

A later [replicated-tree paper](https://martin.kleppmann.com/papers/move-op.pdf) demonstrates that a synchronous central decision is unnecessary for the particular properties of unique parenthood, acyclicity and convergence. The algorithm uses globally distinct, ordered operation timestamps. When an older operation arrives, a replica can undo later operations, apply the older operation, then reconsider the later ones in order. A move previously rejected because of a cycle may become legal, so rejected moves can matter to future decisions.

The authors prove properties of their specified algorithm, including convergence for replicas with the same operation set and distinct timestamps. Their formal model admits forests. It does not establish that every object stays visible, every desired move survives, sibling names remain unique or the protocol fits a particular application’s performance constraints. The basic log grows until old operations can safely be retired.

This later result is evidence against an overly strong generalization from Figma’s choice. I would not attribute that alternative to the 2019 team.

### Independent check in a database

PostgreSQL 17 documents two simultaneous transactions. Each reads a sum from one group and inserts it into the other. The initial sums are 30 and 300. Both transactions can read those original numbers when their snapshots overlap. [Transaction isolation, §13.2.3](https://www.postgresql.org/docs/17/transaction-iso.html)

The arithmetic exposes the problem independently.

- A followed by B produces new values 30 and 330.
- B followed by A produces new values 300 and 330.
- The concurrent observations yield new values 30 and 300.

No serial ordering gives the third pair. The transactions insert different rows, so checking only for competing writes to the same row misses the conflict. Under the documented Serializable behavior, one of these transactions must be retried. Repeatable Read can admit the anomalous result.

The guarantee concerns committed database work. Sending an email before commit and then retrying an aborted transaction can repeat the email. That consequence follows from assuming the email system is outside the database transaction.

### Judgment

Specify what must remain true and construct two independently valid operations against the same starting state. Check their combined result, including what a person can see before agreement. If every allowed combination preserves the relevant property, independent work may be the simplest answer. If the combination can fail, change the representation, coordinate the conflicting decisions, reject an operation, or define reconciliation explicitly.

I would choose a server decision for the Figma case if disagreement is short, rare, recoverable and demonstrably tolerable. Sustained offline work, costly disappearance or frequent conflicting moves would favor maintaining a valid local projection or paying for a more capable replicated algorithm. A small database application may instead benefit from serializable transactions and a reliable mechanism for retrying the complete decision.

**Cost of omission.** Individual handlers, validations and tests all pass while the system admits outcomes no participant intended. The burden falls on people restoring lost work, reconciling balances or explaining contradictory records.

**Boundary.** No combination rule establishes that the underlying business rule is desirable. A perfectly enforced hierarchy may still prevent a legitimate collaboration. A stronger isolation level cannot repair an incorrect individual transaction.

## 3. Lifetime and identity govern what a reference means

### Observations and choices

Historically, a Go loop could give several deferred actions references to one variable. The actions could run after the loop had updated that variable again. In the Go team’s example, parallel subtests ostensibly inspect the values 1, 2, 4 and 6. Every subtest checks 6. An invalid test suite passes without a timing race.

The team examined alternatives including better static analysis, a new loop syntax, mandatory rewriting and a change in meaning. A conservative checker missed cases, while aggressive checks encouraged needless defensive copying. The team selected a new variable per iteration for loop-declared variables, with adoption controlled by language version. [Proposal, May 2023](https://go.googlesource.com/proposal/%2B/master/design/60078-loopvar.md) · [Go 1.22 release notes](https://go.dev/doc/go1.22)

The strongest evidence against making that change unconditionally comes from the same investigation. A crash-handling utility had a genuine requirement to avoid allocation. A pointer to a previously shared variable began requiring allocation under the new semantics in the tested implementation. Declaring the variable outside the loop preserved the necessary behavior. The problem was rare in the examined corpus, yet substantial for the affected code.

The authors report that roughly one in 8,000 test packages failed after the change in Google’s code. Their checker identified problematic test patterns at a much higher rate. Many incorrect tests continued to pass after repair because each intended case happened to satisfy the assertion. [Proposal, “Rationale and Compatibility”](https://go.googlesource.com/proposal/%2B/master/design/60078-loopvar.md)

### Derivation and transfer

There are three separate questions.

1. Which entity does this reference identify?
2. Which version of its state will a later consumer observe?
3. Who keeps that state available, and until when?

Suppose a callback reads a location `v` at execution time, and a loop assigns `v` the values 1, 2 and 3 before executing any callback. If every callback retains the same location and there is no intervening write, all read 3. Distinct closures do not imply distinct captured locations. No concurrency is needed.

Now consider an API retry. The resource can disappear between an initial request and a delayed retry. Amazon describes retaining operation identity beyond the resource’s lifetime so that replaying a creation request after deletion need not create a replacement. A request identifier is useful for distinguishing a historical operation even when the resource it created is gone. [Featonby, “Late arriving requests”](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

A different application might intentionally implement “make sure a resource exists now.” In that case, creating a replacement may be correct. The intended operation determines the useful lifetime of the identity.

### Judgment

Choose snapshot semantics for work concerning the value at selection time, and a live reference for work explicitly concerning current state. Make deliberate sharing visible when the language default points the other way. Treat a change in default semantics as a compatibility decision with real consumers, including tests and supporting tools.

The case for compatibility controls weakens when a team owns every caller, can evaluate the full change together and can repair failures before rollout. Google’s own global switch after repeated internal testing illustrates that alternative. The public ecosystem lacked the same coordinated control.

**Cost of omission.** Teams count callback instances or retry attempts while missing the single location or operation shared underneath. They can accept tests that exercise one case repeatedly, duplicate work after expiry or keep state alive much longer than intended.

**Boundary.** A snapshot can retain old permissions, copy sensitive material or consume memory. A fresh loop variable does not deep-copy the objects its value references. The caller still needs a contract about which state is shared.

## 4. Cost depends on where work occurs and how fast it accumulates

### Two choices with opposite implications

SQLite’s maintainers describe Fossil producing a timeline with a substantial initial query followed by many small lookups for individual entries. Object types require different information, and keeping those lookups near their rendering code simplifies maintenance. Their example reports a typical generation time below 25 milliseconds for a 50-entry timeline, with little time spent inside the database engine. The database is in the application process. [SQLite, “Many Small Queries Are Efficient In SQLite”](https://www.sqlite.org/np1queryprob.html)

A credible alternative would batch the details by object type. It would preserve much of the separation while reducing repeated preparation and execution. If lookups cross a network, or repeated local scans dominate a profile, the balance can change dramatically. The reported timing belongs to that workload. It supplies no general limit for an embedded database.

GitHub’s October 2018 incident demonstrates the same dependence on physical placement and remaining capacity. A connectivity interruption lasted 43 seconds. Automated failover moved database leadership across the United States. The application could not comfortably absorb the extra round-trip time, and the two locations contained different writes. GitHub paused some work to protect data, restored databases and later faced delayed replicas, more than five million queued webhook events and 80,000 Pages builds. Its recovery estimates proved optimistic as normal traffic increased. Additional read capacity helped replicas catch up. Some 200,000 webhook payloads had already exceeded a time limit and were dropped during resumed processing, prompting another pause and a temporary change to that limit. [Jason Warner, “October 21 post-incident analysis”](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/)

### Derivations

For `n` sequential dependent requests with an incremental round-trip delay `r`, the added elapsed time is approximately `n × r` if all other work stays fixed and the trips do not overlap. Two hundred trips at 2 milliseconds add about 400 milliseconds. This is an illustration, not a measurement of either case. Parallel requests can reduce elapsed time while leaving work and contention high.

For backlog `B`, steady completion capacity `μ` and newly arriving work `λ`, all in comparable units, the time to drain is approximately

`T = B / (μ − λ)` when `μ > λ`.

This follows by subtracting new arrivals from completions over each interval. When `μ ≤ λ`, there is no positive drain rate. With 60,000 queued items and capacity of 1,000 per second, new arrivals of 900 per second imply 10 minutes to drain. At 990 per second the answer becomes 100 minutes. At 1,010 the backlog grows.

These estimates assume comparable job sizes, stable rates, no retries or expiry, and no loss of throughput from contention. Real recovery may violate every assumption. GitHub’s description of a nonlinear recovery is evidence to inspect changing load, not evidence that every backlog follows the same curve.

### Judgment

For a slow page, identify the dominant work and the boundaries it crosses before reorganizing the code. For a delayed service, estimate *spare* capacity, the age of the oldest work, deadlines and downstream capacity before announcing recovery. Where feasible, distinguish work that must be preserved from replaceable work for which a more recent state supersedes earlier updates.

The strongest case for immediate high-throughput replay is a downstream system known to have spare capacity and work about to lose value. GitHub also had partners who could be overwhelmed by a sudden release. Rate limiting protects them while delaying users. A choice between those consequences requires evidence from both sides of the interface.

**Cost of omission.** Engineers optimize a count that barely affects response time, or move delay into a queue until a time limit silently changes the meaning of successful acceptance. Operators and partners absorb the invisible cost.

**Boundary.** A fast operation can still be wrong. A queue can be entirely appropriate when work has durable value and enough capacity exists to empty it. The arithmetic alone cannot decide which work may fairly be deferred or discarded.

## 5. Authority has a scope, a duration and a subject

### Observations and choices

WebKit’s earlier tracking-prevention approach left a period after an interaction during which a service could use its cookies when embedded elsewhere. That helped authenticated widgets work. It also meant a person’s visit to one service could let that service recognize them on unrelated pages containing its content, even without interacting with those embeds.

In 2018 WebKit removed that general window for domains classified as having tracking capabilities. It described a narrower mechanism involving interaction with embedded content and a permission decision tied to the embedded party and the site containing it. The change broke some existing login flows, for which WebKit introduced a temporary compatibility provision. [John Wilander, “Intelligent Tracking Prevention 2.0”](https://webkit.org/blog/8311/intelligent-tracking-prevention-2-0/)

In 2021 WebKit described beta behavior broadening an approved request’s reach to other resources from the same embedded party on the current page, along with support for nested frames. It also distinguished a remembered permission decision from active access on a particular page. [Wilander, “Updates to the Storage Access API”](https://webkit.org/blog/11545/updates-to-the-storage-access-api/)

The second decision challenges a simple prescription to make every grant as small as possible. Tiny grants can produce incomprehensible prompts, unnecessary interactions or inconsistent behavior within one apparent user task. Broader grants can silently authorize more than someone recognizes.

### Derivation and illustrations

Represent a permission as a set of allowed combinations of actor, action, resource, context and time. A person’s action supplies evidence about some of those dimensions. A decision to sign in to a service supplies limited evidence about whether it should recognize the same person elsewhere tomorrow.

If a task needs authority set `R` and a proposed grant permits `G`, then `R − G` identifies work the grant blocks and `G − R` identifies authority beyond the stated task. The calculation is useful only after checking who defined the task and whether the set includes legitimate exceptional workflows.

The same distinction applies to a background job retaining the original requester’s access after a role change, a shared document link forwarded to another recipient, or a support application exposing an entire record to answer one narrow question. These are illustrative extensions, not WebKit findings.

### Judgment

Prefer an explicit grant whose extent a person can understand and whose denial leaves a usable path wherever possible. Inspect what a remembered decision permits after navigation, revocation or a change of identity. Include the support burden, people with limited ability to repeat interactions and those whose data is exposed in the trade-off.

I would broaden a narrowly scoped grant when repeated decisions demonstrably obstruct a single coherent task, when recipients and resources stay within an intelligible boundary, and when revocation still works. I would narrow it when an unrelated party can exercise authority or users reasonably infer a shorter duration.

**Cost of omission.** A system can preserve every value, enforce every transaction invariant, run quickly and still enable an unwanted action. People who never interacted with a feature may bear the consequences.

**Boundary.** These cases document browser design decisions. They supply no general legal standard for consent and no controlled demonstration that prompts communicated the intended scope. A precise permission model cannot decide whose interests should prevail.

## 6. The process that produces evidence can change the conclusion

### Observations and choices

Microsoft’s experimentation team reports an MSN test increasing an image carousel from 12 to 16 cards. The change appeared to decrease engagement despite correctly collected interaction telemetry and ample statistical power. The observed proportions of participants differed unexpectedly from the configured allocation. Investigation found that sufficiently engaged people in the treatment group had been excluded by a bot filter. Correcting the issue reversed the result. [Aleksander Fabijan and colleagues](https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/)

The immediately defensible alternative was to reject a change that appeared to reduce engagement. Knowing the expected allocation supplied an independent check on the process producing the apparent result. Without that check, deeper analysis of the retained events might have made a wrong conclusion more convincing.

The Go migration supplies a complementary example. Repeatedly passing an assertion is weak evidence that all intended inputs reached it. GitHub’s incident supplies another. A plausible extrapolation from past progress becomes unreliable if new work changes during the prediction interval.

### Derivation

Consider this invented example with one outcome per assigned person.

| Group | Assigned | Outcomes before filtering | Mean before | Outcomes retained | Mean retained |
|---|---:|---|---:|---|---:|
| A | 4 | 2, 2, 2, 2 | 2 | 2, 2, 2, 2 | 2 |
| B | 4 | 1, 1, 1, 9 | 3 | 1, 1, 1 | 1 |

Dropping only the most active treatment participant changes the observed difference from +1 to −1. This demonstrates possibility, with no claim of statistical significance or resemblance to MSN’s effect size.

An equal participant count would also be insufficient. Drop one value of 2 from A as well and the retained groups become equally large while the reversal remains. A ratio check can flag some distortions. Passing it cannot establish that selection is harmless.

### Judgment

Before trusting an effect, trace cases from eligibility through assignment, execution, recording, filtering and aggregation. Look for an observation produced independently of the mechanism being evaluated. In a test suite that might be the identity of every input reaching the assertion. In an experiment it might be assignment counts and exclusions by variant. For an incident it might be arrivals and completions measured separately.

A diagnostic anomaly warrants investigation. It does not prove a specific cause. I would resume relying on the result after identifying a mechanism that explains the anomaly, checking whether correcting it changes the effect and confirming the decision is robust to remaining plausible exclusions. If the cost of waiting is high, take the reversible action that bounds harm while the investigation proceeds.

**Cost of omission.** A team can invest in more tests, more telemetry or a larger sample and become increasingly confident in the wrong comparison.

**Boundary.** Valid measurement cannot make engagement equivalent to user benefit. Some consequential outcomes are rare, delayed or outside recorded systems. Qualitative observation and a person’s report can expose an exclusion no aggregate was designed to detect.

## Where this account is vulnerable

### Competing explanations

**Perhaps the central skill is simply knowing the platform well.** Knowledge of assistive software, language versions or database isolation would have prevented specific mistakes. That explanation is strong whenever behavior is stable and well documented. Its weakness is that engineering choices routinely connect components whose individual contracts leave gaps. Knowing how one platform works does not tell a team which name components it should collect or whether a duplicate creation is intentional. Platform knowledge and general reasoning are complementary.

**Perhaps simplicity explains the good decisions.** SQLite’s choice and Figma’s acceptance of a rare transient problem fit that explanation. Amazon’s additional request bookkeeping and Go’s version-dependent migration deliberately add complexity. The important comparison is where that complexity lands and how often others would otherwise have to reconstruct the missing behavior. If a single caller can reconcile cheaply, the extra machinery can be a poor bargain.

**Perhaps the common principle is reversibility.** The GOV.UK search change and Go’s staged adoption support it. GitHub’s divergent writes and dropped payloads expose its limit. Reverting code cannot recover a missed delivery or undo disclosure. Reversibility deserves explicit consideration, particularly when evidence is weak, but I would derive the necessary work from identity, state transitions, authority and retention before calling a change reversible.

**Perhaps communication and division of responsibility dominate the technical mechanisms.** A team can understand every principle here and still be unable to change a dependency, coordinate a migration or dedicate time to an accessibility problem. GOV.UK’s many independently maintained services influenced its decision to use an enhancement deployable without markup changes. That is real evidence of organizational influence. This review lacks sufficient comparative evidence to rank organizational mechanisms alongside the six selected principles.

### Overlooked work and the cost of exclusion

- **Maintenance and ownership.** The Go and GOV.UK examples establish that adoption costs matter. They offer little evidence about how teams discover responsibility, preserve rationale or remove obsolete compatibility code over years. Omitting that work risks recommending technically coherent changes that nobody can sustain.
- **Numerical and physical computing.** Rounding, error bounds, memory locality, energy and device constraints receive little direct treatment. The representation and cost arguments overlap with them but cannot substitute for numerical analysis or measurement of specific hardware. A claim to cover firmware or scientific computing would need independent evidence.
- **Decision-making under unequal power.** The people most affected by a form, an authorization model or a service outage may have the least ability to refuse it. A model of grants describes reach. It supplies no ethical ranking of whose burden is acceptable.
- **Failure discovery outside highly instrumented organizations.** Several sources come from teams able to run large test suites, examine extensive telemetry or maintain specialized infrastructure. A small organization may get more value from a short manual trace, a targeted interview or a simple invariant check. I have no comparative study here establishing the best economical method.
- **Long-run learning and feedback.** Filtering can distort one experiment. A product can also change the population, incentives and behavior that determine subsequent measurements. The arithmetic above covers selection, not the dynamics of long-term feedback.

### What deserves further inquiry

I would prioritize three investigations.

1. **Find decisions that improved by removing a safeguard or abstraction.** Seek first-person records with before-and-after work, failure rates and recovery burden. The evidence here is richer on adding protection than on retiring it.
2. **Follow one change across all affected participants.** For example, determine whether a simplified user form increased manual verification, whether an API contract reduced support contacts, or whether a throttled replay protected partners at an acceptable cost. Measure who inherited the work.
3. **Test transfer empirically.** Give practicing engineers an unfamiliar decision with competing defensible choices and incomplete evidence. Compare whether engineers who recognize one of these mechanisms identify a decisive missing fact, revise their judgment appropriately and avoid unnecessary complexity. This report establishes plausible leverage. It does not establish that the six principles improve real-world decisions more than another selection would.

## Evidence notes

All sources below were accessed **2026-12-15** through the public web. The notes distinguish reported events, documented guarantees and authors’ judgments. The calculations and recommendations above are my own unless attributed.

### E1. Search feedback and reading order

**Alice Bartlett, Government Digital Service. [“Improving accessibility on GOV.UK search”](https://technology.blog.gov.uk/2014/08/14/improving-accessibility-on-gov-uk-search/). 14 August 2014.**

- **Locator.** “The problem,” first paragraph. “The tricky part,” both paragraphs. “The solution,” first four paragraphs.
- **Evidence.** A filter changed a separate result region. Accessibility consultation redirected the developer from announcing the whole list to announcing its count. The existing renderer replaced the enclosing region. Splitting templates would keep a single persistent count. The deployed alternative updated another count outside the template and hid the original from assistive technology. The author identified a potential reading-order discrepancy and planned to monitor and reverse the change if necessary.
- **Scope and access.** Read the complete article text. Did not inspect the linked change or independently play the demonstrations. The source documents the decision and anticipated risk. It supplies no follow-up outcome, comparative task-completion study or current compatibility guarantee.
- **Reuse.** The page footer explicitly states Open Government Licence v3.0 except where otherwise indicated. Preserve source attribution and check separately credited material.

### E2. Multiple ways of operating one control

**Robin Whittleton, Government Digital Service. [“Improving forms with new radios and checkboxes”](https://technology.blog.gov.uk/2016/12/13/improving-forms-with-new-radios-and-checkboxes/). 13 December 2016, with author reply 14 December 2016.**

- **Locator.** “Getting browser vendors to fix their bugs,” paragraphs 1–4. “A new style for radios and checkboxes,” paragraphs 3–6. “Making custom controls accessible,” paragraphs 2–5. “Rolling it out,” final substantive paragraph. Reply to Barney under comment 1.
- **Evidence.** User research exposed confusion between resized single- and multiple-choice inputs. The team retained native inputs, added visual replacements and preserved a fallback. Speech software version 12 worked under hiding techniques that failed in version 13. Transparency restored interaction in their tests. The author explains why reducing integration work mattered across independently maintained government services and identifies browser improvement as a reason to return to native rendering.
- **Scope and access.** Read the article and relevant author reply. No underlying session records or independent reproduction. Historical browser and product behavior only. The reported positive feedback from an adopting service is qualitative.
- **Reuse.** Open Government Licence v3.0 in the footer, subject to exceptions.

### E3. Information required from a name

**GOV.UK Design System team. [“Ask users for Names”](https://design-system.service.gov.uk/patterns/names/). Living guidance, no publication date visible in the inspected text.**

- **Locator.** “When to use this pattern,” “Single or multiple name fields,” “Labelling name fields,” “Avoid asking for a person’s title,” “Allow users to change their name,” and “Research on this pattern.”
- **Evidence.** The guidance recommends collecting a name only for a service purpose. It describes the wider range accommodated by a single field and the inability to recover components reliably from it. It distinguishes a commonly used name from one recorded on documents and explains why an update path matters.
- **Scope and access.** Read relevant guidance and research section. Did not follow the linked external studies. This is the organization’s recommendation, not an estimate of population frequencies or proof that a particular form works in every jurisdiction.
- **Reuse.** Open Government Licence v3.0 indicated in the footer, subject to exceptions.

### E4. Distinguishing an operation from its parameters

**Malcolm Featonby, Amazon Builders’ Library. [“Making retries safe with idempotent APIs”](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/). No publication date visible in the inspected article.**

- **Locator.** “Retrying and the potential for undesirable side effects,” singleton scenario. “Reducing client complexity with idempotent API design,” request-parameter comparison through the `ResourceAlreadyExists` discussion. “Semantic equivalence and support for default retry strategies,” two CLI examples. “Late arriving requests and the life span of unique client request identifiers,” first and final paragraphs. “Responding when a customer changes request parameters on a subsequent call where the client request ID stays the same.”
- **Evidence.** A missing response does not tell a caller whether a creation occurred. Matching parameters can collapse intentional duplicates. Amazon describes caller-provided identity, recording operation identity together with changes, and returning a meaningfully equivalent response even though resource status may have changed. The account describes retaining identity for a resource lifetime plus a later interval and detecting changed parameters for an existing identifier.
- **Scope and access.** Read relevant text and examples in separate page segments. Large response listings were partly elided by text extraction, and diagrams were not inspected. The singleton and late-message sequences are explicitly hypothetical. The article reports design practice. It is not a current exhaustive EC2 contract, a promise of unlimited deduplication or a demonstration that an arbitrary cross-service operation can be made atomic.
- **Reuse.** No explicit article reuse grant established.

### E5. Choosing conflict semantics in a collaborative application

**Evan Wallace, Figma. [“How Figma’s multiplayer technology works”](https://www.figma.com/blog/how-figmas-multiplayer-technology-works/). 16 October 2019.**

- **Locator.** “Syncing object properties,” first five paragraphs. “Syncing object creation and removal,” paragraphs 1–4. “Syncing trees of objects,” two design goals through the cycle example and temporary disappearance, then final paragraph on atomic parent and position. “Implementing undo,” first three paragraphs.
- **Evidence.** The reported design resolves property conflicts according to server order, preserves object identity across moves and keeps a single parent link on each child. A cycle demands a separate check. Immediate local feedback can temporarily disagree with authoritative state. The author treats object disappearance as an accepted rare cost. The undo discussion supplies a different invariant, preserving the present after undoing, copying and redoing in a shared document.
- **Scope and access.** Read relevant article text. The embedded animations and implementation were not examined. This is an architect’s account of one historical design. It does not quantify conflict rates or establish the present implementation.
- **Reuse.** No explicit reuse grant established for the article or separately credited illustrations.

### E6. A formal alternative to central rejection

**Martin Kleppmann, Dominic P. Mulligan, Victor B. F. Gomes and Alastair R. Beresford. [“A highly-available move operation for replicated trees”](https://martin.kleppmann.com/papers/move-op.pdf). IEEE Transactions on Parallel and Distributed Systems 33(7), 1711–1724. The [author’s publication record](https://martin.kleppmann.com/2021/10/07/crdt-tree-move-operation.html) dates it October 2021, DOI 10.1109/TPDS.2021.3118603.**

- **Locator.** Author-hosted PDF, pp. 4–7, §§3, 3.1, 3.4–3.5 and §3.7 “Log truncation.” Page 8, §§4.1–4.2, the three theorems concerning parent uniqueness, acyclicity and commutation of operation lists. Page 11, §6.1 final paragraph on Figma. Page 12, §7.
- **Evidence.** The algorithm permits local operations and delayed or reordered delivery. It assumes a communication layer that handles loss and duplicates, globally unique node identifiers and unique totally ordered operation timestamps. It revisits decisions after earlier operations arrive. The stated proofs establish at most one parent, no cycles and equal resulting state from equal operation sets under the timestamp condition. A forest is allowed. The authors identify other desirable properties outside the proved set. Unbounded history requires a safe retirement criterion.
- **Scope and access.** Read selected sections of the 14-page author-hosted PDF through extracted text and checked bibliographic details on the publication page. Did not run the Isabelle development, inspect every proof file or reproduce the evaluation. The report relies on the stated theorems, not a claim of independent proof verification. The publication record’s date is reported as given.
- **Reuse.** The publication webpage states Creative Commons Attribution 3.0 Unported unless otherwise specified. The linked paper’s separate publication status warrants checking rights before preserving its full contents. Open access alone does not establish an unrestricted reuse grant.

### E7. Database guarantees and a counterexample to local checks

**PostgreSQL Global Development Group. [“13.2. Transaction Isolation”](https://www.postgresql.org/docs/17/transaction-iso.html). PostgreSQL 17 documentation.**

- **Locator.** §13.2.2, opening paragraphs and serialization failure discussion. §13.2.3, opening three paragraphs, `mytab` example and explanatory paragraphs immediately after it, then the paragraphs on consistent use, SQLSTATE `40001` and unique-constraint errors.
- **Evidence.** The documented Repeatable Read implementation can maintain a stable snapshot while admitting a result incompatible with serial execution. The worked example has initial groups containing 10 and 20, and 100 and 200. Two transactions write sums to the opposite group. Serializable processing can abort one to prevent an impossible joint commitment. The documentation explains retry and monitoring costs, limitations on using uncommitted observations and exceptional error behavior.
- **Scope and access.** Read relevant documentation sections. Did not execute a database or extend this guarantee to other engines, external effects or transactions operating at weaker isolation.
- **Reuse.** The versioned [“Legal Notice”](https://www.postgresql.org/docs/17/legalnotice.html), copyright lines and first permission paragraph, explicitly permit copying, modification and distribution subject to retaining the specified notices and paragraphs. Consult that page for exact preservation terms.

### E8. Language semantics, compatibility and measurements

**David Chase and Russ Cox. [“Proposal: Less Error-Prone Loop Variable Scoping”](https://go.googlesource.com/proposal/%2B/master/design/60078-loopvar.md). May 2023, living repository copy.**

- **Locator.** “Background,” pointer, closure and parallel subtest examples. “Transition Support Tooling,” final three paragraphs. “Rationale and Compatibility,” especially “Changing the semantics globally would disallow gradual code repair,” “Changing the semantics is usually a no-op, and when it’s not, it fixes buggy code far more often than it breaks correct code,” the `savedMappings` example, and “Static analysis is not a viable alternative.” “Open issues,” performance subsection.
- **Evidence.** The authors contrast intentional and accidental reference sharing. They describe their internal migration, repeated comparative test runs, a tool for isolating the loop responsible for a changed result, and both test bugs and a genuine new allocation in unusually constrained code. Their package-level test-failure estimate and checker findings have different interpretations. The authors acknowledge the sampling limitation of one organization’s code.
- **Scope and access.** Read selected sections of the repository text. Did not inspect raw tests, benchmark results or linked discussions. The document is a proposal and argument by its advocates. The release evidence below establishes what shipped. No unsupported estimate of worldwide economic damage was adopted.
- **Reuse.** No document-specific permission established for this separate repository. Do not automatically extend the Go website’s content license to it.

### E9. Preview and actual release

**David Chase and Russ Cox. [“Fixing For Loops in Go 1.22”](https://go.dev/blog/loopvar-preview). The Go Blog, 19 September 2023.**

- **Locator.** “The Problem,” paragraphs after the production example. “The Fix,” version-selection discussion. “Previewing The Fix,” internal rollout report. “Fixing Buggy Tests,” `TestAllEvenBuggy` and explanation.
- **Evidence.** The authors explain why retaining a loop variable through later execution can defeat intended test coverage. They report the preview, gradual version control and several months without reported production problems after internal adoption. This is evidence from their own rollout, not proof of no failures.
- **Scope and access.** Read the cited sections and code example. Did not investigate linked incident records or execute playground examples.

**The Go project. [“Go 1.22 Release Notes”](https://go.dev/doc/go1.22). Version 1.22.**

- **Locator.** “Changes to the language,” first bullet. “Tools” → “Vet” → “References to loop variables.”
- **Evidence.** The release documentation confirms per-iteration creation for variables declared by the loop and the corresponding analyzer change under the applicable language version. It supplies no general guarantee about values referenced by a variable or allocation behavior.
- **Scope and access.** Read the relevant sections only. Other release changes were outside scope.
- **Reuse for both Go website sources.** The Go project’s [“Copyright”](https://go.dev/copyright) page, opening paragraph, identifies Creative Commons Attribution 4.0 for site content subject to exceptions and a BSD license for code. Preserve the distinction.

### E10. A local cost model with measured context

**SQLite project. [“Many Small Queries Are Efficient In SQLite”](https://www.sqlite.org/np1queryprob.html). Page updated 31 May 2025, example query log captured 16 September 2016.**

- **Locator.** Sections 2–4, particularly §4 paragraphs 1–7 and the dated lead-in to the SQL log. Page footer for update date.
- **Evidence.** The authors explain that an in-process database avoids repeated application-to-server messages. Fossil combines a complex timeline query with entry-specific retrieval. The project reports a typical sub-25-millisecond page-generation time for 50 entries and argues that separation of entry-type logic is valuable. The supplied log makes the multiplicity of the calls inspectable.
- **Scope and access.** Read the explanatory sections and samples from the long query log. Did not reproduce the profile or count all statements. Hardware, distributions and conditions for the timing are insufficient for a transferable benchmark. The reported measurements support a counterexample to a universal query-count rule.
- **Reuse.** The project’s [“SQLite Copyright”](https://www.sqlite.org/copyright.html), “SQLite Is Public Domain,” first two paragraphs, declares the project’s deliverable code and documentation dedicated to the public domain while distinguishing other materials. Confirm the coverage of any externally supplied examples before copying them.

### E11. Recovery with changing traffic and expiring work

**Jason Warner, GitHub. [“October 21 post-incident analysis”](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/). 30 October 2018, updated 19 December 2021.**

- **Locator.** “Background,” opening incident description. “Incident timeline,” 21 October 22:52, 23:13, 23:19 UTC and 22 October 06:51, 11:12, 13:15, 16:24, 16:45, 23:03 UTC. “Next steps,” “Resolving data inconsistencies,” “Communication,” and first technical initiative.
- **Evidence.** A short loss of connectivity led to geographically distant primaries and unequal write histories. The team described the data-integrity reason for delaying work, a premature recovery estimate, new load as people began work, additional read replicas, and the tension between draining pending work and overloading partners. The report distinguishes restored service from later reconciliation. It explicitly reports dropping expired payloads during replay.
- **Scope and access.** Read the cited text and timeline. Did not inspect raw telemetry, incident channels or diagrams. The report is retrospective and internally authored. Its opening statement about user data should not be used to claim every webhook was delivered. One timeline paragraph estimates elapsed writes inconsistently with its heading. This report avoids relying on that precise duration.
- **Reuse.** No explicit article reuse grant established.

### E12. Changing the scope of permission

**John Wilander, WebKit. [“Intelligent Tracking Prevention 2.0”](https://webkit.org/blog/8311/intelligent-tracking-prevention-2-0/). 4 June 2018.**

- **Locator.** “Removal of the 24 Hour Cookie Access Window,” opening paragraph and example timeline. “User Prompt For the Storage Access API,” paragraphs describing scope and remembered choice. “Temporary Compatibility Fix: Automatic Storage Access for Popups,” opening two paragraphs. FAQ discussion of authenticated widgets and the old window.
- **Evidence.** The author explains the rationale for replacing a broad period of embedded cookie access with a decision tied to interaction and the site pair. The example uses a subscription service to illustrate continued access and expiry. The account identifies real compatibility trouble with some login arrangements and a temporary response.
- **Scope and access.** Read the relevant prose, not browser code or prompt screenshots. The example timeline is hypothetical. No measured privacy outcome or consent-comprehension result is provided.

**John Wilander, WebKit. [“Updates to the Storage Access API”](https://webkit.org/blog/11545/updates-to-the-storage-access-api/). 10 February 2021.**

- **Locator.** “Changes to API Functionality,” both subsections. “How-To #1,” steps 2–4 and explanatory paragraph. “How-To #2,” steps 5–9.
- **Evidence.** The author separates an active page grant from remembered approval, describes extending access within a page to further resources of the approved party, and explains why a denial and an approval permit different follow-up actions. The release context expressly distinguishes beta functionality from then-shipping versions.
- **Scope and access.** Read relevant sections. Historical implementation descriptions only. No present browser conformance or legal interpretation inferred.
- **Reuse for both.** WebKit’s [“Licensing WebKit”](https://webkit.org/licensing-webkit/) opens with software-specific licensing information. It was inspected for scope and does not establish a grant for these blog articles.

### E13. An observation process that changed an experiment’s sign

**Aleksander Fabijan, Vaibhav Kumar Bajpai, Trevor Blanarik, Max Caughron, Kewei Chen, Ruhan Zhang, Adam Gustafson, Venkata Kavitha Budumuri and Stephen Hunt, Microsoft Experimentation Platform. [“Diagnosing Sample Ratio Mismatch in A/B Testing”](https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/). 14 September 2020.**

- **Locator.** “How Do SRMs Impact A/B Tests?” complete carousel account. “How widespread are SRMs and why do they happen?” discussion of multiple possible causes. “Finding the SRM root cause,” triggering example and comparison with the unfiltered population. Author list before references.
- **Evidence.** The team describes an unexpected reduction in the measured outcome alongside anomalous participation counts. A behavioral exclusion rule removed highly engaged participants in the changed variant. Correcting the issue changed the direction of the result. The authors also describe selection introduced by examining only users satisfying a condition that differs between variants.
- **Scope and access.** Read the relevant article text. The case lacks raw counts, effect estimates and an independently reproducible analysis. The article links a longer research paper, which was inaccessible in full through the web tool. The case here rests on the team’s published account alone. The table in section 6 is an independent illustration.
- **Reuse.** No explicit article reuse grant established.

## Unread leads

- Fabijan and colleagues’ [“Diagnosing Sample Ratio Mismatch in Online Controlled Experiments: A Taxonomy and Rules of Thumb for Practitioners”](https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/), July 2019. The publication listing was accessible, but the linked ACM paper was unavailable through the web tool. I did not use unexamined paper details as evidence.
- The replicated-tree authors’ proof files and runnable implementation, linked from their [publication record](https://martin.kleppmann.com/2021/10/07/crdt-tree-move-operation.html), would allow stronger independent verification of the formal result and its execution costs. Neither was run or inspected.
- The GOV.UK search implementation and subsequent user findings would help settle whether the dual-count compromise survived contact with users. The original article provides a change link, but I did not establish the later outcome.

## Process disclosure

I investigated independently using public web searches, first-person design accounts, a retrospective incident report, versioned documentation and an author-hosted formal paper. I looked for cases where the usual recommendation changes under comparable conditions, including a technical result published after an earlier design choice. I checked the cited passages, dates or versions where available, and the arithmetic of the illustrative cases. I used no repository material, earlier proposals, private sources, connected applications or other researchers. I performed no runtime experiments or independent proof checks. The main limitation is selection bias toward organizations that publish detailed engineering accounts. No other departure from the brief.
