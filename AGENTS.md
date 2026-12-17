# Beyond Syntax

Interactive essays for practicing engineers. Learners make a decision, see what changes and explain the trade-off.

- For product work, start with [the PRD](docs/prd.md) and [product map](docs/product-map.md). Use the [curriculum index](curriculum/journey/README.md) for the six disciplines and closing incident.
- Prioritize lesson quality and navigation. Follow the [MVP architecture](docs/adr/0001-mvp-stack-hosting-and-analytics.md) for hosting, analytics and progress. Accounts and cross-device sync are deferred.
- For new research, start with the [charter](research/README.md). Give independent researchers only their self-contained brief in a fresh context. Keep [curriculum](curriculum/README.md) separate until the designated comparisons.
- Preserve lesson IDs, separate evidence from editorial judgments and flag unverified claims. Keep presentation decisions out of research drafts.

## Frontend architecture

- Before adding UI to a feature, lesson or exercise, check [the shared components](src/shared/ui). Import them through `#ui/*`. If a component almost fits, extend it with a reusable variant.
- Add missing reusable controls to `src/shared/ui` using UI SDK where it fits. Only that directory may import or re-export `@ui-sdk/*`. Run `npm run lint` to check the boundary.
- Keep feature components, logic and styles together in `src/features/<feature>`. Keep bespoke lesson interactions with their exercise until a shared pattern emerges.
- Preserve the existing typography, colors, spacing and interaction patterns. Reuse the [base styles](src/base.css) and shared component styles.

## Git history

- Keep each meaningful iteration as a separate commit so the project’s evolution is visible in `git log`.
- Use a Conventional Commits subject for every commit, such as `docs(research): define the scope of independent discovery`.
- After a blank line, always include a descriptive body. Explain what prompted the change, why this approach was chosen and what it aims to accomplish. Include relevant feedback, trade-offs and observed results when available. A future reader should understand the decision without the chat transcript.
