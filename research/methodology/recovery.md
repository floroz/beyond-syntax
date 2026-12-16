# Recover earlier research

Use these records for retrospective comparison or historical verification. The [research handoffs](README.md) explain when to compare earlier work.

## Recover the first collection

The complete v1 snapshot is Git commit `a07354caa075b05d494f0f93e8bcf2cb091e36fe`. From the repository root, extract it into a fresh temporary directory so the original relative links work without changing the checkout.

```sh
snapshot=a07354caa075b05d494f0f93e8bcf2cb091e36fe
destination=$(mktemp -d)
git archive "$snapshot" research curriculum | tar -xf - -C "$destination"
printf '%s\n' "$destination"
```

The snapshot contains 26 research files and nine curriculum files. The original assignments and prompts are in `research/orchestration.md` and `research/editor-brief.md`. The reading list, notebooks, selected texts and curriculum use their original paths and identifiers. The preceding draft’s credits are available at `5e662e9`. The [source library](../library/README.md) keeps the reading records and [review access limits](../library/README.md#provenance-and-access-limits) in this checkout.

## Curriculum review

Read the editorial decisions, review limits and corrections from the repository root with the following command. Substitute `01.md` through `07.md` for `README.md` to inspect one discipline’s review.

```sh
git show a07354caa075b05d494f0f93e8bcf2cb091e36fe:research/reviews/README.md
```

## Recover the synthesis as published

The [synthesis record](synthesis.md) reports checks at `aa2ea983f1130cbb4f77cd04e98f88741a311066`. To reproduce that layout and its links, run the extraction above with this commit as the snapshot. Its 96 files under `research/current/` include the original handoff and synthesis record. Quoted assignments and historical checks retain the paths and counts from their own phase.
