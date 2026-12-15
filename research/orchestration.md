# Independent curriculum research

## Coordinator instructions

Use GPT-6.3 Astra with reasoning effort explicitly set to **High** in a fresh context for each discipline. Record the model and effort used for each pass. For a revision, give the editor the [comparative research brief](editor-brief.md), one assignment row, its current discipline and review, the corresponding works from [the reading list](reading-list.md) and any available source notes for that discipline. For a first draft, use the prompt below. Supply no prior chat, product plans, other editors' drafts or visual direction. Use an isolated working folder. Run independent assignments in batches as capacity permits.

| Discipline | Briefs | Source IDs | Primary question |
|---|---:|---|---|
| 01 Problem framing | 5 | B18 B12 B27 B02 B29 | Which outcome, vocabulary and constraints determine success? |
| 02 Computational thinking | 7 | B08 B09 B10 B11 | How can we model the computation and reason about its cost? |
| 03 Software design | 9 | B01 B02 B03 B04 B05 B06 B07 | Where should a change stop propagating? |
| 04 Correctness and verification | 5 | B19 B07 B25 B04 | What evidence would expose a false assumption? |
| 05 Architecture and distributed systems | 14 | B13 B15 B14 B17 B16 B12 | What behavior can a design guarantee when components disagree or fail? |
| 06 Production engineering | 8 | B20 B21 B22 B23 B24 | How do we keep software safe and useful as conditions change? |
| 07 Engineering organizations | 5 | B26 B30 B31 B28 B25 B24 B27 B29 | How do humans coordinate work and decide what to change? |

## First draft prompt

> You are the sole research editor for {discipline}. Produce {count} independent concept briefs for practicing software engineers. The goal is practical judgment. Assume familiarity with code, requests and data storage. Explain just enough theory to reason about a real choice. Write only {assigned file}.
>
> Start with {works}. Identify the engineering decisions these sources clarify. Read accessible primary material and supplement it with original papers, author publications, public engineering reports and relevant counterexamples. Keep durable insights. Examine where conditions have changed or authorities disagree. Distinguish evidence from your own recommendation. Record which edition or excerpt you actually consulted. Use metadata for scope only. Mark inaccessible passages as reading leads. Never claim access to an entire book from a preview.
>
> Order by conceptual dependency. For each brief, write a stable numbered heading with the academic concept, a bold practical question, then **Decision**, **Reasoning**, **Check** and **Evidence** paragraphs. Give a concrete situation with competing constraints, show how two plausible choices lead to different consequences, recommend one under explicit assumptions and give a second case where the reader must reason again. Include the expected reasoning. Invent original cases and label synthetic numbers. Keep the first pass around 100–145 words per brief.
>
> End with **Sources**. Resolve each local evidence ID to author, linked title, locator where available and what was checked. Identify which claims remain uncertain. Return the file and research limits. Do not copy prose, diagrams or exercises. Exclude tools of the moment and presentation choices.

## Review and handoff

1. **Breadth.** Collect drafts in isolation. Check IDs, missing decisions, scope and overlaps. Preserve distinctions when a principle recurs for a different reason.
2. **Evidence.** Give a fresh reviewer a single discipline and its references. Ask which claim each source actually supports, whether an assumption reverses the recommendation and whether the second case tests transfer. Request an exact passage locator for consequential claims. Log gaps. Do not promote metadata to evidence.
3. **Refinement.** Return only relevant corrections to the assigned editor. Preserve existing IDs. Record dependencies, conflicting advice and unresolved claims. A lead that cannot be checked stays a lead.
4. **Synthesis.** A managing editor reconciles handoffs across disciplines, checks credits and signs off each revised brief. Only then derive the longer essay, examples and presentation outside the research collection.

See the [review notes](reviews/README.md) for the status of each draft and the [source library](sources/README.md) for the evidence and its limits. A case invented for teaching does not establish an empirical result.
