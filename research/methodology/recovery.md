# Recover earlier research

Use these records for retrospective comparison or historical verification. The [research handoffs](README.md) explain when to compare earlier work.

## Recover the synthesis as published

The [synthesis record](synthesis.md) reports checks at `aa2ea983f1130cbb4f77cd04e98f88741a311066`. To reproduce that layout and its links, run the following from the repository root.

```sh
destination=$(mktemp -d)
git archive aa2ea983f1130cbb4f77cd04e98f88741a311066 research | tar -xf - -C "$destination"
```

Its 96 files under `research/current/` include the original handoff and synthesis record. Quoted assignments and historical checks retain the paths and counts from their own phase.
