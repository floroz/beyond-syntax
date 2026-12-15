# Research workflow

For new work, use the [charter](README.md) and [lead handoff](current/README.md). The former workflow and editor assignments are retired.

## Recover the first collection

Use this record only for retrospective comparison or historical verification. The complete v1 snapshot is Git commit `a07354caa075b05d494f0f93e8bcf2cb091e36fe`. From the repository root, extract it into a fresh temporary directory so the original relative links work without changing the checkout.

```sh
snapshot=a07354caa075b05d494f0f93e8bcf2cb091e36fe
destination=$(mktemp -d)
git archive "$snapshot" research curriculum | tar -xf - -C "$destination"
printf '%s\n' "$destination"
```

| Original path | Contents at the snapshot |
|---|---|
| `research/orchestration.md`, `research/editor-brief.md` | Original assignments, prompts and review procedure |
| [Reading list](reading-list.md) | Nominated works and notebook references |
| [Sources](sources/README.md) | Reading notes, case records and attributed text selections with reuse terms |
| [Reviews](reviews/README.md) | Editorial decisions, revisions, checks and unresolved issues |
| [Curriculum](../curriculum/README.md) | Original IDs, briefs and worked cases |

The archive contains 26 research files and 9 curriculum files. The reading list, notebooks, text selections, reviews and curriculum remain in place for existing links. Evaluate their claims against the original sources before carrying them forward.
