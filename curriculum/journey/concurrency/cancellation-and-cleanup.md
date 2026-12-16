# Cancellation and cleanup · Can the next import have this buffer?

The desk imports a stream of six-byte records. The first two are `R1EAST` and `R2WEST`. A clerk wants a progress update within 50 ms. If it says “still reading,” the import must continue in order. There is no rewind.

A buffer pool lends the importer an array. Returning it allows the pool to lend the same bytes to someone else immediately. A read can fill fewer than six bytes. Every successful read advances the stream by the number it reports.

## Review this cleanup

The handler starts a read into the rental and waits up to 50 ms. When the wait expires, it requests cancellation, reports “still reading” and returns the array in a cleanup block. Another import rents the array at 51 ms. At 54 ms the original read succeeds with three bytes.

**Which action would you move, and who will do it?** The read can finish before the cancellation request reaches it. Assume its own final result, including failure or completed cancellation, guarantees it has stopped using the array.

## Two things have to finish

At 51 ms the new renter can write a header. At 54 ms the first read can replace it with `R1E`. Nobody needs to write at exactly the same instant. The elapsed wait freed the clerk to do other work. Requesting cancellation asked the reader to stop. Only the read's own completion ends its permission to write here.

Even a perfectly timed return can lose a record. If the importer throws away the three bytes and starts a fresh six-byte record, the next six spell `ASTR2W`. The stream moved even though the clerk saw no result.

For a few busy streams, give each stream one continuing reader with a private scratch array. Start it before the clerk waits. The clerk can stop waiting without canceling the import or closing its stream.

The reader records the three valid bytes and asks for three more **starting at position 3** (counting from zero). If only `A` arrives, it now has `R1EA` and asks for two bytes at position 4. Repeat until the reader can hand off an independent copy of `R1EAST`. Only then may it overwrite that space. The next record starts at `R2`. End of input halfway through a record means truncation. If failure or cancellation leaves the position unknown, stop and flag the import for recovery.

## What would change the design?

Thousands of idle streams each keeping six bytes may still be cheap. For 10,000 streams, six bytes each total 60,000 bytes before overhead. With a 64 KiB scratch array apiece that's 625 MiB. If measured retention warrants pooling, rent only while assembling a record. Give the continuing reader responsibility for returning each rental once after all uses end.

With either design, bound the number of open streams and admit only as many reads as you can keep through cleanup. Observe late failures. A stalled read occupies its place even after every clerk has left.

If the caller can wait through cleanup, the original handler can keep responsibility and wait for the real result. That simplifies ownership but gives up the fixed response bound when a read stalls.

**Try a different cut.** The timer fires with four bytes already saved and a read for two more in flight. One byte arrives successfully afterward. What happens next?

Keep `R1EAS`, request one byte and require `T` to complete the expected first record in this test. Then check the entire second record. A test that checks only for a timely status update could miss both corruption and lost input.

*Evidence.* The schedule is fictional. The [lifetime review](../../../research/review/interfaces.md#lifetime) checks the distinction between safe reuse and stream position. [Cleanup alternatives](../../../research/investigations/lifetime.md#alternatives-under-the-same-obligation) explain which guarantees an actual adapter must provide. No shutdown time is assumed.

[Concurrency and Execution](README.md) · [Month · day 5](../month.md#week-1--what-did-the-caller-get) · [Next · Day 6 · two processes try to reserve one room →](../data/records-and-room-conflicts.md)
