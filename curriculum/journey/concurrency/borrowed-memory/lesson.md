# Borrowed memory and retention

The parcel sorter works perfectly when you feed it one box at a time. Then someone stops the conveyor to clear a jam. The scanner keeps reading labels. When the belt starts up again, a parcel slides down the wrong chute.

## Stop the belt

Keep these two boxes in front of you. Their labels stay put throughout the test.

| Parcel number | Depot code on the box |
|---:|---|
| 381 | LIMA |
| 382 | OSLO |

The scanner has four bytes of scratch space, one per letter. It writes each new code into the same four positions. For each scan the program adds a fresh instruction to a queue. The instruction contains the parcel number as an integer and a **view** of the code. A view tells the sorter where to look for the letters.

Draw four squares. Scan 381, fill the squares and draw the first instruction with an arrow to its letters. Leave the belt stopped.

**Predict both routes before you scan 382.** Now scan it and read the queued instructions in order. A teammate suggests making the sorter's views read-only. Would you ship that fix?

<details>
<summary>Interactive experience · Follow parcel 381 through the jam</summary>

Put the two printed labels above the stopped conveyor. After the first scan, let the reader look through instruction 381's four-letter window and pin a route prediction for each box. On the second scan, keep the first instruction open. Show which cells the scanner writes and which parts of each instruction change.

Start the belt. Route each parcel by reading its window at that moment and lay the result beside its printed label. Reset to an empty queue and try read-only windows. Show who can write the cells in each run. All scans and belt movements are discrete steps in a local browser model.

</details>

After the second scan, the program has kept exactly this information.

```text
parcel 381  ──┐
              ├──▶  scanner bytes 0–3    O S L O
parcel 382  ──┘
```

Both parcels go to **OSLO**. The first instruction still says 381. Its arrow still points to the same four bytes. A read-only view prevents the sorter from changing the letters. The scanner can still replace them. One thread can run every step in sequence and get this wrong.

The scanner lends you the code until the next scan. That's the lifetime of the **borrow**. The storage itself can last the entire shift.

## When would you copy the letters?

Intake has to keep running through a jam. You can copy each code into four private bytes when the instruction enters the queue or when it leaves. You can also insist on finishing each route before scanning again.

**Choose where to spend the four bytes, if at all.** Stop the belt, scan as many boxes as your rule allows and restart it. For each copy, write down the letters available at the instant you make it.

The current test counts two boxes leaving the sorter and checks that 382 went to OSLO. Which of the three designs could pass? What would you check to catch both a wrong turn and a stalled scanner?

<details>
<summary>Interactive experience · Move the copy along the conveyor</summary>

Start each trial with the same two unscanned labels. Place a copy step at entry or exit, or connect the scanner directly to the sorter. When a copy fires, draw four new cells, fill them from the current source and redirect that instruction's arrow. In direct routing, scan 381 during the jam and wait until it has been routed before scanning 382.

Show the current test result for each choice. Let the reader add checks for 381's destination and the number of labels read before restart. Apply the checks to all three runs side by side, with the routes and bytes copied still visible. Count only the four-letter payload. Replay the invented sequence locally with a fresh queue and scratch space.

</details>

All three pass the current test. Check that **381 goes to LIMA** and that **both labels were read before restart**. Copying on the way out fails the first check. It gives you two independent copies of **OSLO**. The last chance to save LIMA passed when the scanner started writing the next code.

I'd copy on the way in, before asking for another scan. Now the queue can drain hours later and still give **381 → LIMA** and **382 → OSLO**. It costs four bytes per queued code plus overhead and a little work on every scan.

Direct routing gets both destinations right, but 382 waits for the belt to restart. If a jam can stop intake, I'd save the copy and use the borrowed code directly. Check that the routing call really finishes the job. A call that just puts the view on another queue moves the bug.

A counter that only tracks how many boxes are bound for Lima can compare the code during the scan, increment a number and forget the letters immediately.

## Optional · Can a copy save memory?

Now the sorter reads archived shipping manifests. Each occupies a separate 2 MiB array. The data never change. The queue holds 50 four-byte depot codes, each a view into a different manifest. Those views are the only way the program can still reach the arrays.

**Would you copy all 50 codes to save memory?** Add up the bytes the sorter needs and the storage that could be reclaimed if you replaced every view. Repeat while an auditor is still reading every manifest.

<details>
<summary>Interactive experience · Zoom out from the depot codes</summary>

Begin with 50 four-letter windows. Zoom out to reveal one backing array per window and trace the queue's references. Let the reader replace the views with independent copies. Mark an array eligible for collection only when its last reference disappears.

Restore the views, add a second set of references from the auditor and repeat. Keep separate totals for code payload and eligible backing storage. Compute reachability in the browser from the diagram alone, without sampling process memory or predicting collection.

</details>

The codes occupy just 50 × 4 = **200 bytes** within 50 × 2 = **100 MiB** of arrays. A view keeps its entire underlying array reachable. This is **retention**. With independent copies, all 100 MiB of arrays become eligible for collection. The process might keep that memory for future allocations.

During the audit the arrays stay reachable anyway. Copying saves none of that space and adds another 200 bytes plus overhead. Before changing the queue, find out who else still needs the manifests.

---

*Sources.* The sorter is fictional. [A Python test](../../../../research/extensions/review/concurrency.md#checks) queued two read-only views of one reused array. [Go's database cursor](../../../../research/investigations/lifetime.md#a-cursor-makes-the-loan-explicit) gives a real example of a limited borrow. [Keeping arrays alive](../../../../research/investigations/lifetime.md#correct-values-can-retain-too-much) explains why the calculation covers reachability alone.

[Concurrency and Execution](../README.md) · [Full sequence · Cancellation and cleanup →](../cancellation-and-cleanup/lesson.md)
