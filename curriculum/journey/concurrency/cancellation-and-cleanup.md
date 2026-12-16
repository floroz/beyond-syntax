# Cancellation and cleanup

You press *Record* in a music app. After 50 ms without a sound sample, the app should show *Waiting for audio*. Leave it recording. The opening notes of the session matter, and there's no way to rewind a live microphone.

The recorder rents an array from a pool to hold the incoming sound. A developer suggests giving it back when the timer fires. Why tie up memory for a microphone that's still silent?

## Try it with two microphones

The microphone driver writes straight into the rented array. It may deliver fewer bytes than requested. Once the pool gets an array back it can lend it out immediately. Asking the driver to cancel a read sends a request. The driver reports the outcome separately.

**At 50 ms, what would you let the app do immediately?** Consider showing the message, asking for cancellation and returning the array. Here's one possible run if it does all three.

| Time | What happens |
|---|---|
| 0 ms | The recorder starts a read for the left and right channels of a piano microphone. |
| 50 ms | The wait expires. The app asks the read to cancel, shows *Waiting for audio* and returns the array. |
| 51 ms | A drum microphone gets the same array and fills it with six bytes. |
| 54 ms | The piano read beats the cancellation request and successfully writes three bytes at the start of the array. |
| 55 ms | The mixer takes the six bytes that were meant to be drums. |

Each stereo **frame** holds one instant of sound. The first three bytes belong to the left channel and the next three to the right.

**Which instrument supplied each channel of that frame? Which line of the schedule would you change to keep them separate?**

Piano in the left ear, drums in the right. The writes happened three milliseconds apart.

At 50 ms the app can stop waiting. It can also *ask* the read to stop. In this example the read promises to stop using the array only when it reports its own final result, whether success, failure or completed cancellation. Keep the array until then, and through any remaining use of the bytes it produced.

## Give the piano its own array

That fixes the mix-up between instruments. There's still a way to scramble the piano.

Label the first twelve bytes from the piano with letters so we can follow them through two frames. Each successful read advances the microphone stream by the number of bytes it returns.

| Frame | Left | Right |
|---|---|---|
| First | `ABC` | `DEF` |
| Second | `GHI` | `JKL` |

The read at 54 ms returned `ABC`. **If the app discards that late result and takes the next six bytes as a new frame, what plays on the left and right?**

`DEF` plays on the left. `GHI` plays on the right. The first frame's right channel and the second frame's left channel have become a perfectly plausible six-byte result.

For a handful of busy microphones, I'd give each one its own reader with a private array. Only that reader can start a read on its microphone, and it finishes one read before starting another. Start the reader before the app begins its 50 ms wait. When the timer fires, update the display and leave the reader alone.

The reader saves the count alongside the bytes. With `ABC` in positions 0–2, it asks for up to three more bytes starting at position 3. If only `D` arrives, it asks for two at position 4. Once it has `ABCDEF`, it hands an independent copy to the mixer. Now it can reuse the array for `GHIJKL`.

Run the timer again with `ABCD` already saved and a read for two more in progress. Let just `E` arrive late. The next request should ask for **one** byte at position 5. Check both complete frames at the mixer.

If the stream ends partway through a frame, report a truncated recording. If a failure or cancellation leaves the number of consumed bytes unknown, stop and flag the gap. The next six bytes alone can't tell you where a frame begins.

## When is a pool worth it?

Imagine hosting 10,000 mostly idle audio streams. A six-byte array per stream costs 60,000 bytes before overhead. If the reader batches many frames in a 64 KiB buffer, keeping one per stream costs **625 MiB** (10,000 × 64 KiB ÷ 1,024 KiB per MiB).

If few streams are reading at once and measurements show those idle buffers matter, rent a buffer only when a read is needed. The reader keeps any unfinished frame and returns each rental exactly once after all uses end.

Limit open streams and outstanding reads to what you can keep until cleanup finishes. Someone still has to observe late failures. A stalled read occupies its place even after the display closes.

If the display can wait, the code that starts the read can wait for its final result and do the cleanup itself. That's simpler, though a stalled read can then delay the response past 50 ms.

---

*Sources.* The recording and timing are fictional. [The .NET memory and pool contracts](../../../research/investigations/lifetime.md#two-histories-consistent-with-the-timeout) explain when reuse is safe. [Tests of split six-byte records](../../../research/extensions/review/concurrency.md#checks) checked byte order without running an audio driver. [The lifetime review](../../../research/review/interfaces.md#lifetime) explains why cancellation and shutdown times depend on the actual reader.

[Concurrency and Execution](README.md) · [Route map](../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Full sequence and short route · Tables, keys and constraints →](../data/records-and-room-conflicts.md)
