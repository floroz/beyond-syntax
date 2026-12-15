# Beyond Syntax

Interactive essays for practicing engineers. Learners make a decision, see what changes and explain the trade-off.

- For product work, start with [the PRD](docs/prd.md) and [product map](docs/product-map.md). Keep MVP work within disciplines 01 and 05.
- Treat [curriculum](curriculum/README.md) as independent editorial work. Give each research editor only its [brief](research/orchestration.md) and assigned sources in a fresh context.
- Preserve lesson IDs, separate evidence from editorial judgments and flag unverified claims. Keep presentation decisions out of research drafts.

## Git history

- Commit prototype work locally on `main` unless the user requests another branch. Keep each meaningful iteration as a separate commit so the project’s evolution is visible in `git log`.
- Use a Conventional Commits subject for every commit, such as `feat(reader): introduce replication lag before the first experiment`.
- After a blank line, always include a descriptive body. Explain what prompted the change, why this approach was chosen and what it aims to accomplish. Include relevant feedback, trade-offs and observed results when available. A future reader should understand the decision without the chat transcript.
