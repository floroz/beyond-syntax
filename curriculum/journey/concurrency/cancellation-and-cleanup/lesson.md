# Cancellation and cleanup

You press *Record* in a music app. After 50 ms without a sound sample, the app should show *Waiting for audio*. Leave it recording. The opening notes matter, and there's no way to rewind a live microphone.

The recorder rents an array from a pool. A developer suggests giving it back when the timer fires. Why tie up memory for a microphone that's still silent?

## Stop at 50 ms

The microphone driver writes straight into the rented array. It may deliver fewer bytes than requested. The pool can lend a returned array out immediately. Asking the driver to cancel a read sends a request. The driver reports the outcome separately. That's when it promises it's done with the array.

Draw six cells for one stereo **frame**, an instant of sound. Positions 0–2 are the left channel and 3–5 are the right. At 0 ms the app starts a piano read into those cells. At 50 ms the timer fires. There's still no result from the driver.

**Make three separate decisions.** Would you update the display? Ask the driver to cancel? Return the rental? Mark the owner of the six cells. Then play out this possible sequence, even if you requested cancellation.

- At 51 ms a drum microphone rents an array and fills all six cells. It gets the piano array if available, otherwise a fresh one.
- At 54 ms the piano read succeeds. It writes three bytes at the start of its original array and reports completion.
- At 55 ms the mixer copies the six bytes from the drums' rental.

**Which instrument supplied each channel at the mixer?** Change just the return decision at 50 ms and trace both writes again. In the run with two arrays, mark when you can copy the piano bytes and safely return each rental.

<details>
<summary>Interactive experience · Hand out the next six audio cells</summary>

Pause the clock at 50 ms with a piano read pointing into a numbered rental. Place the display, cancellation request and return controls beside it. Keep the driver's pending operation and the pool's record of who holds the array on separate lines.

Step to 51, 54 and 55 ms. Assign the drums the first available array and label each cell with the instrument that last wrote it. Show the driver's final outcome beside any cancellation request. Let the mixer read the drums' array at 55 ms.

On replay, give each loan its own ticket, even when the pool lends out the same array twice. Let the reader copy the piano bytes after completion and return each loan. Flag reads or writes after return, including the driver's late write. A second return of the same ticket leaves the current loan alone. Show any tickets still open at the end.

Run a fixed fictional history in the browser. The clock moves by events, with no audio driver, live timer or sound required.

</details>

If you returned the piano array at 50 ms, the drums filled it at 51. The piano replaced the first three bytes at 54. The mixer gets **piano on the left and drums on the right**. The two writes happened three milliseconds apart.

Keep the rental and the drums get their own six cells. Copy the three piano bytes after the driver reports success at 54 ms, then return that rental. Return the drums' rental once the mixer has taken its copy at 55 ms. Showing a message changes neither write. Asking for cancellation still permits the late success we just traced.

Keep the rental until the driver reports its final outcome, whether success, failure or completed cancellation, and through any remaining use of its contents. Return it **exactly once**. For this recording I'd update the display at 50 ms and leave the piano read running.

## Give the piano its own array

Start fresh with one microphone. The first twelve bytes from the piano have these labels so we can follow them across two frames. Each successful read advances the stream by the number of bytes it returns.

| Frame | Left | Right |
|---|---|---|
| First | `ABC` | `DEF` |
| Second | `GHI` | `JKL` |

The first read returns `ABC` after the display timer fires. You can keep the three bytes or discard them. The next deliveries are `D`, then `EF`, then as much of the remaining stream as you ask for.

**Assemble the next six bytes for the mixer under each policy.** Cross off each delivery on the stream. Which original frame supplied each half? Then start over with `ABCD` already saved and only `E` arriving late. Write down where the next read should start in the array and how many bytes to request.

<details>
<summary>Interactive experience · Rebuild the left and right channels</summary>

Put the twelve source letters above a six-cell array numbered from zero. Keep the original frame boundaries visible. Step the stream cursor past the late bytes and let the reader keep or discard them. For each following read, choose a destination position and a positive maximum count that fits. Each delivery stops at that count, leaving any excess for the next read. Show which cells were filled, skipped or overwritten. On handoff, trace the six cells back to their sources, flag gaps and clear the cells for the next frame.

Reset to the four-byte start and test the next request against both complete frames. In a separate failure case, hide how far the driver advanced. Leave a visible gap at the last known position. The local model uses scripted short reads and never supplies an invented count after that failure.

</details>

Discarding `ABC` leaves `DEF | GHI` for the mixer. The first frame's right channel and the second frame's left channel have become a perfectly plausible six-byte result. Giving the piano its own array protected it from the drums. It couldn't put the consumed letters back.

Keep `ABC` and save the count alongside it. Ask for up to three bytes at position 3. When only `D` arrives, ask for two at position 4. Now hand an independent copy of `ABC | DEF` to the mixer. Reuse the array for `GHI | JKL`.

With `ABCD` saved and `E` just delivered, ask for **one byte at position 5**. The mixer should get the same two complete frames.

If the stream ends partway through a frame, report a truncated recording. If a failure or cancellation leaves the number of consumed bytes unknown, stop and flag the gap. The next six bytes alone can't tell you where a frame begins.

## When is a pool worth it?

For a handful of busy microphones, I'd give each one a reader with a private array. Only that reader starts reads on its microphone, one at a time. Start it before the app begins its 50 ms wait. It can finish assembling a frame even while the display says *Waiting for audio*.

Imagine hosting 10,000 mostly idle audio streams. A six-byte array per stream costs 60,000 bytes before overhead. If the reader batches many frames in a 64 KiB buffer, keeping one per stream costs **625 MiB** (10,000 × 64 KiB ÷ 1,024 KiB per MiB).

**Would a pool of 160 such buffers be enough?** At 50 ms, 160 streams each have one read in progress. In one run the other 9,840 have no read in progress. In another, each has a read waiting for its first byte. Count the rentals you can safely give back when the timers fire.

In the first run, one buffer per active read fits in **10 MiB**. In the second, you'd need all 625 MiB to start every read. The timers free **zero** rentals. Silence tells you very little about demand for the pool.

If few streams are reading at once and measurements show those idle buffers matter, rent a buffer only when a read is needed. Save any unfinished frame separately before returning the rental.

Limit open streams and outstanding reads to what you can keep until cleanup finishes. Someone still has to observe late failures. A stalled read occupies its place even after the display closes.

If the display can wait, the code that starts the read can wait for its final result and do the cleanup itself. That's simpler, though a stalled read can then delay the response past 50 ms.

---

*Sources.* The recording and timing are fictional. [The .NET memory and pool contracts](../../../../research/investigations/lifetime.md#two-histories-consistent-with-the-timeout) explain when reuse is safe. [Tests of split six-byte records](../../../../research/extensions/review/concurrency.md#checks) checked byte order without running an audio driver. [The lifetime review](../../../../research/review/interfaces.md#lifetime) explains why cancellation and shutdown times depend on the actual reader.

[Concurrency and Execution](../README.md) · [Route map](../../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Full sequence and short route · Tables, keys and constraints →](../../data/records-and-room-conflicts/lesson.md)
