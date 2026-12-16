# Investigation record

Phase 4 · 15 December 2026

The lead and each investigation worker used GPT-6.3 Astra at High effort. Each worker started in a fresh context without a conversation fork. The brief specified a single file in this directory and the public web. This was an instruction, without filesystem isolation. The lead used the [charter](../README.md), [handoff](../methodology/README.md) and [commission](../exploration/README.md), consulting the linked proposals to disambiguate case names and locate candidates for preservation. No prior findings or other workers’ drafts were supplied to the investigators.

## Common brief

> Phase 4 independent deep investigation for Beyond Syntax. Readers are practicing engineers with uneven theory who need to defend a real decision and recognize what would reverse it.

Each worker received its question and boundaries from “Commissioned now”, with links removed and minor wording changes for direct address. Case identifiers added for disambiguation are recorded below.

> Use public web and your own file ONLY. No other files, chats, prior work, Forge, agents, Git or user contact. Write only research/current/investigations/[task].md (directory exists). Independently investigate in depth, no quotas, lesson or UI decisions. Read primary sources directly, seek original literature or accessible book passages, field evidence and credible counterevidence. Recover what was knowable at a real decision point, competing promises, mechanism in plain terms, strongest practical rival at the same obligation, costs and who bears them. Derive a discriminating observation, reversal in another setting and when to stop. Show working. Distinguish field observations, guarantees, deductions, examples and judgments. Report unknowns and how to find out. For EVERY source studied preserve author/org, title, direct URL, date/version when available, access date (project date 2026-12-15), exact passage locator, access scope and substantive original reading notes robust to link rot including limits. Separate unread leads. Flag explicitly reusable material with terms for lead to archive separately. No operational offensive content. Avoid semicolons and explanatory colons in prose. Return very short status with path, finding and limit.

## Batch log

Task names match file stems. The lead kept two workers active when possible. A free slot could start the next assignment while the other report in the previous pair was being finished. Each row identifies a shared commit. Workers could start at different times. No investigator received an earlier return.

| Batch | Tasks | Case names supplied beyond the heading and remit | Commit |
|---|---|---|---|
| 1 | eligibility, commitment | Basecamp, Welsh households with no recourse to public funds, GDS country picker, supplied in follow-up messages | `23f9869` |
| 2 | search, ordering | — | `db4628b` |
| 3 | lifetime, dependencies | — | `0941a76` |
| 4 | conflicts, uncertain | AWS DynamoDB DNS publication | `d050778` |
| 5 | capacity, placement | SQLite | `f963471` |
| 6 | delegation, disclosure | Zanzibar | `bda7254` |
| 7 | checks, measurement | sqllogictest, Raymond Chen’s UI thread, MSN | `a642a60` |
| 8 | migration, recovery | GitHub October 2018 | `2cb0da5` |
| 9 | responsibility | — | `86bba93` |

## What the lead checked and preserved

The lead checked each return against the assigned decision and bounded comparison, inspecting its argument, source structure, limitations and selected passages. The checks were scoped. They did not include reproducing each investigator’s experiment, visiting every link or independently confirming each claim. No investigator reported a departure from the common brief. Some used in-memory calculations. Experiment descriptions state what was actually executed and what remains a proposed test. The phase lead’s separate runs use the local Python and SQLite versions recorded with their results.

The lead preserved the procedure and first public-service selections in `7e6a162`, the local runs in `91709b7`, the bounds and driver checks in `ff04761`, the participation and payment notes in `c2886fe` and the appeal passage in `1cb06d4`. None of that supporting work was supplied to the investigators. See the [supporting material](README.md#supporting-material) for direct access.

Original reading notes are the main preserved record. Short selections were chosen where a version, inequality, condition or scope distinction would otherwise be hard to check if a link vanished. Terms, changes and source links are recorded locally. We did not mirror the web, reproduce whole books, assume rights to interview data or treat a software repository’s licence as permission to reproduce outside contributors’ reports. Several additional reusable candidates remain linked with rights notes. Older licensed selections are linked in place. Some published documents could only be read via an indexed copy or an alternate publisher URL. A source mentioned as inaccessible in an investigator's return can therefore have a later partial check in a supplement.

## Retrospective comparison

The final independent return was committed in `86bba93`. After the appeal supplement in `1cb06d4`, the lead opened the [recovery record](../methodology/recovery.md) and verified the retained reading list, source library, reviews and curriculum against snapshot `a07354caa075b05d494f0f93e8bcf2cb091e36fe` with a scoped Git diff. These paths were unchanged. The earlier curriculum was consulted for the original 05.08 example and its context. No independent return was revised in light of earlier work.

Two fresh GPT-6.2 Sol workers at High effort received assigned investigations, matching notebook and book IDs, the charter, the reading list and permission to check public primary sources. Their briefs asked for what strengthens, changes, challenges or fails to transfer, counterexamples, corrections, unread gaps and explicit source and reuse notes. Each could write only its comparison file. The operations worker reported one inadvertent read-only Git status check during file discovery despite the instruction to leave Git to the lead. It changed no Git state or other files.

| Owner | Scope | Preserved in |
|---|---|---|
| Phase lead | [People and decisions](comparison/people.md), B12, B18, B26–B31, and the [replica case](comparison/replica.md) | `f20cceb` |
| compare_foundations | [Foundations](comparison/foundations.md), B01–B11, B19 and B25 | `e04e920` |
| compare_operations | [Operations](comparison/operations.md), B13–B17 and B20–B24 | `e04e920` |

The lead separately checked two passages identified by the operations comparison and retained them in [Recovery](sources/recovery.md) in `e04e920`. These comparisons preserve differences in access and disagreements. The next phase still needs fresh critical readers.

## Integrity checks

The lead compared all 17 report files byte for byte with their batch commits, checked that each contained source links and an access date, verified local Markdown targets and section references, checked table structure and fenced blocks, and checked that B01 through B31 appeared in the comparison. The lead reran the three Python blocks in the SQLite and importer supplements and reproduced the reconstruction of 5,914 permutations of zero through seven distinct ranks, including the empty ordering. Repeated timing measurements naturally vary. The Git whitespace check covers the scoped research changes. These checks say nothing about continued availability of external material, whether a report’s interpretation is correct or whether its examples transfer to a deployment.
