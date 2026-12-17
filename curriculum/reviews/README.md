# Reviewing the lesson previews

The [journey](../journey/README.md) has six introductions, 41 independent lessons and one closing incident. The transfer reviews document what an engineer should be able to decide in a different system. The earlier reports describe prior drafts and their checks. Their control names and examples may have changed.

## Editorial review · 17 December 2026

A developer reviewing [API contracts](../journey/architecture/api-contracts/lesson.mdx) found the sequence hard to follow, noticed changes in the narrator’s voice and wanted more explanation between short statements. The revised lesson became the [authoring benchmark](../authoring.md#give-the-reasoning-room). This pass applied the prose standard to all 41 lessons, the closing incident and six introductions. The numbered timeline remains specific to the cancellation example.

The review looked for places where the reader had to infer why a choice failed, why an alternative worked or what would change the recommendation. These passages are useful checks for the next reader.

| Case | What the revision makes explicit | A question to try after reading |
| --- | --- | --- |
| [Billing](../journey/architecture/api-contracts/lesson.mdx#ask-the-system-that-controls-the-outcome) | The job’s local copy of `due` survives the cancellation. The short code example reproduces the order of events. | If the job checks a second time and then pauses again, what can still go wrong? |
| [Audio recording](../journey/concurrency/cancellation-and-cleanup/lesson.mdx#keep-the-count-with-the-bytes) | A partial read advances the stream. The byte count determines where to resume and how much space remains. | What could the mixer hear if the reader handed over the same array and immediately reused it? |
| [Catalog totals](../journey/data/joins-and-counts/lesson.mdx#a-correct-total-can-hide-the-wrong-tracks) | Two errors cancel out when a repeated track and a missing track have the same duration. | What would a query that returned only the total fail to establish? |
| [Leaderboard](../journey/performance/tail-latency-and-throughput/lesson.mdx#count-the-players-who-miss-the-deadline) | The 198th sorted reply connects the percentile calculation to the promised number of timely answers. | What would the script miss if all players asked during the pause? |
| [Expense report](../journey/distributed/broker-delivery/lesson.mdx#what-if-progress-and-the-result-disagree) | The same saved position can survive a crash on either side of the addition. | With only the offset, which expense can a replacement prove was counted? |
| [Refunds](../journey/reliability/rollback/lesson.mdx#a-missing-reply-ties-up-the-remaining-70) | A second till can pay the outstanding amount again while the first payment is still pending. | What evidence would let the shop release the reservation? |
| [Newspaper launch](../journey/reopening/lesson.mdx) | Six places are enough only when the score is approved early enough for the final build. | What changes if the editor can defer the score but still needs every edition? |

The manuscripts kept their headings, tables, source notes, 44 illustration references and 49 exercise references. The only new code sample is the billing race. The production browser suite passed all 108 checks. The development run passed 102 with six production-only checks skipped. These are editorial and rendering checks. Whether the explanations improve comprehension and transfer still needs observation with practicing engineers.

## Try a lesson with a practicing engineer

[Run the prototype](../../PROTOTYPE.md#running-locally) and open `/curriculum`. Give the reader a direct link to one lesson without showing them the review notes. Let them choose whether to use the controls. Ask them to predict a result, explain what caused it and identify one cost of their preferred design. On a phone, watch whether they find the result of a change without help.

Then introduce an unfamiliar case. The questions below are starting points. Leave time for the reader to ask about missing assumptions. If they can replay the lesson perfectly but stall here, find the step in the reasoning that didn’t carry over. If they can explain the principle but the controls lead them elsewhere, revisit the experiment.

| Transfer review | Lessons | An unfamiliar case to try | Earlier review |
| --- | ---: | --- | --- |
| [Software Architecture and Design](transfer-architecture.md) | 5 | A web form and a bulk import reject the same addresses. Only the form should suggest corrections. Where should each decision live? | [Architecture](architecture.md) |
| [Concurrency and Execution](transfer-concurrency.md) | 5 | An image preview times out while a decoder still owns the pixels. When may a new preview overwrite them? | [Concurrency](concurrency.md) |
| [Data Systems](transfer-data.md) | 6 | Splitting orders by country spreads traffic evenly. Can two countries still sell the last item in one warehouse? | [Data](data.md) |
| [Performance and Scalability](transfer-performance.md) | 6 | A test client waits for each reply. Would you trust it to predict a rush of independent sign-ins after a school bell? | [Performance](performance.md) |
| [Distributed Systems](transfer-distributed.md) | 8 | A customer revokes a shared link. Can a server that has saved the update to disk still grant access? | [Distributed](distributed.md) |
| [Reliability and Production Engineering](transfer-reliability.md) | 11 | A parcel still shows “Awaiting pickup” after the courier’s visit. Which records could distinguish a missed pickup from a lost scan? | [Reliability](reliability.md) |
| [Closing incident](transfer-reopening.md) | Standalone | A label printer reconnects after an outage. Can new shipments proceed while yesterday’s labels are still being counted? | [Recovery](reopening.md) |

## What the earlier transfer reviews establish

The reviewers were AI agents. No practicing engineers participated as learners. The checks can reveal gaps in the explanations, conflicting outcomes and unusable controls. Pacing, retention and whether people can apply the ideas independently still need observation with real readers.

### What changed after independent reading

- A reader could fit an abstract workload onto writers without knowing what to measure. [Sharding](../journey/data/partition-keys-and-sharding/lesson.mdx) now counts stock updates by key in a shared peak minute and spells out how to place a warehouse on the new writer.
- The [closing incident](../journey/reopening/lesson.mdx) now traces what the second operator reads after waiting for a lock. It also makes the bank’s duplicate protection expire explicitly.
- The instructor found that an empty lookup could mislead a reader after a lost reply. [API contracts](../journey/architecture/api-contracts/lesson.mdx) follows a reservation that might still arrive. [Retries and idempotency](../journey/distributed/retries-and-idempotency/lesson.mdx) distinguishes the payment history visible in the simulation from what two surviving receipts can prove.
- A second reader checked the payment explanation and the election tie. [Consensus](../journey/distributed/consensus-and-leader-election/lesson.mdx) now uses the two term-seven entries already on the page. A separate editor caught an impossible timeline in a hypothetical [diagnosis](../journey/reliability/diagnosis/lesson.mdx). The database can supply a stale page in the alternate trace because it replies before the server sends the page.

### Verification for this pass

The six introductions, 41 lessons and closing incident kept their routes. The 44 illustrations and 49 exercises have matching briefs. The revision changed 21 existing exercise implementations and two illustrations, and added three exercises for pacing requests, returning to a previous database and promoting a replacement writer.

Two independent learner passes covered all the essays between them. The instructor read every essay and introduction. A final editor revisited all introductions, 12 lessons and the closing incident. Automated checks covered the 48 rendered pages at 320 and 1280 pixels, with an accessibility scan at desktop width. These checks cover initial layouts and selected interaction paths. They cannot establish accessibility for every reader or every combination of controls.

The full browser runs used the revised curriculum with the site shell from `1f0dcc8` to isolate concurrent landing page edits. All 127 development tests passed. Production passed 124 and skipped the three development-only prototype tests. After the last two prose corrections, the eight affected checks passed again in each build. With the updated homepage in the shared project, `npm run check` passed including 70 tests, and all 24 selected browser checks passed, including the preview index walk through every lesson.
