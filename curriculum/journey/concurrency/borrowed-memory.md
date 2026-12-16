# Borrowed memory and retention

The parcel sorter works perfectly when you feed it one box at a time. Then someone stops the conveyor to clear a jam. The scanner keeps reading labels, and when the belt starts up again, a parcel slides down the wrong chute.

Here are two scans from an invented test. Pause the belt until both are through.

| Parcel number | Depot code on the box |
|---:|---|
| 381 | LIMA |
| 382 | OSLO |

The scanner has four bytes of scratch space, one per letter. It writes each new code into the same four positions. For each scan, the program adds a fresh instruction to a queue. The instruction contains the parcel number as an integer and a **view** of the code. A view tells the sorter where to look for the letters.

**When the belt starts up, which chute does each parcel take?** Would your answer change if the sorter only had permission to read the letters?

## Open the queue

After the first scan there's one instruction. If you run it now, it looks in the scanner's four bytes, finds `LIMA` and sends parcel 381 down the right chute.

After the second scan, here's everything the program has kept.

```text
parcel 381  ──┐
              ├──▶  scanner bytes 0–3    O S L O
parcel 382  ──┘
```

Both parcels go to **OSLO**. The first instruction still points exactly where it did before. A read-only view prevents the sorter from changing the letters. The scanner can still replace them. One thread can run every step in sequence and get this wrong.

The scanner lends you those bytes until the next scan. That's the lifetime of the **borrow**. The scratch space itself can live for the entire shift.

## What does the sorter need to keep?

To keep scanning during a jam, I'd give each queued instruction its own four bytes. Copy the letters **before requesting the next scan**. The queue pays four bytes of storage per code plus any overhead, and the scanner does a little more work.

Try the jam again. Make the scanner reuse the same storage, then drain the queue and check for **381 → LIMA** and **382 → OSLO**. Counting two instructions would pass with the bug intact. So would checking only the last parcel.

If a new machine can finish routing each box before scanning the next, it can read the borrowed code directly. A jam now stops scanning too. Check what the routing call does before it returns. If it just puts the view on another queue, you've moved the bug.

A counter that only tracks how many boxes are bound for Lima needs even less. Compare the code during the scan and increment a number. The counter can forget all four letters immediately.

## Optional · Can a copy save memory?

Now the sorter reads archived shipping manifests. Each manifest occupies a separate 2 MiB array in memory. The data never change. The queue holds 50 four-byte depot codes, each a view into a different manifest. Those views are the only reason the program can still reach the arrays.

**How much storage could the program reclaim by copying all 50 codes and dropping the views?** Then suppose an audit is still using every manifest.

The codes occupy just 50 × 4 = **200 bytes** within 50 × 2 = **100 MiB** of arrays. A view keeps its entire underlying array reachable. This is **retention**. With independent copies, all 100 MiB of arrays become eligible for collection. The process might keep that memory for future allocations.

During the audit the arrays stay reachable anyway. Copying saves none of that space and adds another 200 bytes plus overhead. Before changing the queue, find out who else still needs the manifests.

---

*Sources.* The sorter is fictional. [A Python test](../../../research/extensions/review/concurrency.md#checks) queued two read-only views of one reused array. [Go's database cursor](../../../research/investigations/lifetime.md#a-cursor-makes-the-loan-explicit) gives a real example of a limited borrow. [Keeping arrays alive](../../../research/investigations/lifetime.md#correct-values-can-retain-too-much) explains why the calculation covers reachability alone.

[Concurrency and Execution](README.md) · [Full sequence · Cancellation and cleanup →](cancellation-and-cleanup.md)
