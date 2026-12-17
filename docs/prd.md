# Beyond Syntax · Product requirements

**Updated 17 December 2026** · [Product map](product-map.md) · [Glossary](glossary.md)

The [current sequence](../curriculum/journey/README.md) determines the lessons and their order. The [original proposal](mvp-lessons.md) and [delivery plan](delivery-plan.md) describe the December 15 edition. Its seven disciplines and proposed 19-lesson release explain the numbered practice links.

## 1 · The promise

An engineer should leave a short session able to explain a decision they previously made by habit. Give them a constraint, let them choose, then show what their choice costs. Within a week or two, they should have stronger explanations to bring to a design interview or a production review.

**Who it serves.** Practicing engineers who have shipped software but have gaps in their mental models. Assume basic programming, web requests and databases. Explain unfamiliar prerequisites in context. No framework expertise required.

**Why now.** The landing page makes the case that delegating implementation increases the importance of judgment. AI stays out of the lessons. The curriculum should remain useful when today's tools disappear.

**Why build it.** Give the founder a concise alternative to scattered tutorials and a public example of thoughtful engineering and visual explanation. A visitor should be able to share a lesson directly.

## 2 · What learners can open

The curriculum has 41 independent lessons across six disciplines, each with an optional introduction. It moves from Software Architecture and Design through Concurrency and Execution, Data Systems, Performance and Scalability, Distributed Systems, and Reliability and Production Engineering. The closing incident asks the reader to make a recovery decision with incomplete evidence. It also works as a direct entry point.

Four more lessons appear under **Additional practice**. Each pair has an introduction, experiments that support comparison, and a recap with credits. The two sets cover problem framing and architecture and distributed systems. Preserve their original lesson IDs and use positions 1 and 2 within each set for display.

## 3 · Experience requirements

| ID | Learner experience | Acceptance example |
|---|---|---|
| P1 | A brief landing page explains the premise and offers a working excerpt from a lesson. | A visitor can choose an action and see a consequence right away. They can continue into the lesson or explore the curriculum. |
| P2 | One curriculum links to every introduction, lesson, practice set and the closing incident. | A learner can jump to Distributed Systems, read any lesson and return to the same group. Previous bookmarks open the equivalent content. |
| P3 | Open lessons directly. Remember only the path of the last lesson that opened successfully in this browser. | Resume opens the essay from the beginning. With storage blocked the link works until reload. Failed or abandoned loads preserve the previous link. |
| P4 | Every lesson pairs a named concept with a real question, explanatory prose, purposeful motion and an observable consequence. | A reader can see why a decision helped, what it cost, and what change in circumstances would favor an alternative. |
| P5 | Learners can move forward, skip an exercise or replay it freely. | Opening and leaving an essay changes only the resume link. No action assigns a reading status. |
| P6 | Every lesson offers **Report a bug** with separate fields for steps to reproduce, expected behavior and actual behavior. The app supplies the lesson ID and title as fixed context and attaches the lesson URL internally. | The learner can review the three fields before sending. The form hides the URL and offers no copy-draft action. For public release, **Send** delivers the report to danieletortora.contact@gmail.com through a free email service without opening a mail app. Nothing is sent before the learner selects **Send**. |
| P7 | A discipline closes with a short recap and credits. | A reader can identify contributing works and authors without navigating a book catalog. Unconsulted sources are excluded. |
| P8 | Readers can recover from a failed load and use controls as soon as they appear. | A failed lesson offers retry and a link to Curriculum. Back works. A missing address offers the same curriculum. Text stays readable while controls load. A failed exercise leaves the essay usable. |

**Open requirements.** P7 is available for the two practice sets. Recaps and credits for the six disciplines remain future work. P6 still uses email drafts. Direct delivery and a common report form across all readers remain open.

**Interim delivery.** The form may open a prefilled message in the learner’s email app. Once the draft opens, the email client controls what is visible and editable. Direct submission in the browser is required for public release.

## 4 · The editorial standard

**Name the subject.** Lead with the precise topic and a question from practice. For example, *Replication lag* followed by *Why did my profile change disappear?* Use a storyteller's opening, a colleague's explanation and precise definitions.

**Give prose at least half the explanatory work.** A reader should be able to reconstruct the mechanism and trade-off from the writing. Motion should reveal timing, causality or a change that is harder to hold in memory. Review the balance editorially. Screen area and word counts are poor proxies.

**Let the learner act.** Introduce a situation, invite a prediction or decision, play the consequence, explain the mechanism and recommend an approach under stated assumptions. Use a changed constraint to invite reconsideration. No scores or quiz verdicts. The same setup and choice produce the same result. Exploring every branch is optional unless comparison itself is essential.

**Choose motion deliberately.** Every instructional graphic begins at level 2. Level 2 animates an explanation, 3 lets the reader manipulate a variable, 4 reveals a decision's consequences, 5 connects decisions, and 6 permits bounded experimentation where it adds insight. No still-only teaching images. Take inspiration from [ByteByteGo’s visual guides](https://bytebytego.com/guides/) for concise diagrams. Create original compositions, artwork, language and sequences. Keep the surrounding platform quiet.

**Read across languages.** Use the language that makes the mechanism easiest to follow. Explain unfamiliar syntax where it appears and let readers reason through examples without running code or choosing a language.

**Treat sources with care.** Research privately tracks evidence, assumptions and disagreements. Write original explanations and examples. End each discipline with a compact “Intellectual foundations” credit listing work, author or editor, relevant edition and link where known. Preserve attribution for specific borrowed ideas where needed. Clear rights separately for any reproduced material. A credit alone does not grant permission to reuse a figure or text.

## 5 · Release evidence

- Review the full sequence, closing incident and additional practice against P4 and P5. Test direct entry, skipped actions, returning, replay, and reading a discipline in a different order.
- Walk through the landing sample, a first visit, resume, local data loss and a bug report using a test recipient or simulated delivery. Verify that the release flow works without a configured email client. Check keyboard operation, small screens and a reduced-motion step-through that conveys the same sequence.
- Interrupt a lesson download and delay the app and exercise scripts independently. Verify recovery, the first keyboard and pointer actions, and the previous Resume link. Check old and new addresses with scripts disabled.
- Ask practicing engineers to reason through a changed case after the lesson. Listen for a constraint, a consequence and a defensible decision. If they can only recall the term, revise the explanation.

## 6 · Later and excluded

The [four-week selection](../curriculum/journey/month.md) is an editorial route. Guided navigation along that selection, transitions between disciplines and additional forms of learner feedback are future work. Validate pacing and transfer with practicing engineers before promising completion times.

Accounts, cross-device synchronization, certificates, locked challenges, achievements, streaks, points, leaderboards, conventional quizzes, a general sandbox, a continuous fictional world and a public book library remain outside the MVP.

## 7 · Product decisions

The homepage example follows a saved profile from Leeds to York. A reader’s choice carries into the matching lesson on direct continuation and clears when they leave. Returning from Curriculum starts fresh.

Use one name, **Curriculum**, across the product. Show available material and preserve shared links. Keep lesson notes, experiments and comparisons in the open lesson. Opening a page establishes no reading or completion status. See the [architecture decision](adr/0001-mvp-stack-hosting-and-analytics.md) and [deployment guide](cloudflare-deployment.md).
