# Atomicity and locks

A video uploader opens a second connection when the first is slow to get a reply. The original connection is still waiting for permission to write the first thousand bytes. The new one asks to start at byte 500. Both will use any permission they get.

Your upload server lets several connections write to the same file at once, provided each gets its own stretch of bytes. Once the server replies *Go ahead*, the connection can start writing. What's the last thing the server should do before sending that reply?

## While the first connection waits

Requests take turns on a single thread. While one request waits for the account service to check its upload token, the thread can work on another. The server keeps a list of claims in memory. It starts empty. No claim expires or gets released during the test.

Here's the code under review.

```text
if the range overlaps a claim on this file, refuse
wait for the account service to check the token
if valid, add the claim to the list and reply “Go ahead”
```

All three tokens are valid. The byte numbers below include both ends.

1. The original connection asks for bytes 0–999 of the video. Pause it while it waits for the account service.
2. The new connection asks for bytes 500–1499 of the video. Let it finish the procedure.
3. A third connection asks for bytes 0–999 of a photo. Let it finish too.
4. Resume the original connection.

**Who has permission to write byte 750 of the video?** Count the “Go ahead” replies for that byte. Then try the same order with a lock around each list access. A lock lets only one request at a time into the protected code. Here each request releases it as soon as it finishes reading or writing the list.

The new connection finds no claim on the video and gets permission. The photo gets its own go-ahead. Then the original connection resumes at the last line. Its token is valid. Now **both video connections can write byte 750**.

Every list access in this sequence already happened one at a time. Adding those locks changes nothing. Even if a later entry overwrote an earlier one, the first writer would still have its reply.

## Who should get the bytes?

Suppose either connection may win and the photo must be able to proceed during the wait. I'd check for conflicts after validation.

```text
wait for the account service to check the token
if invalid, refuse
if the range overlaps a claim on this file, refuse
add the claim to the list
reply “Go ahead”
```

The check and the addition must be **atomic**. Other requests must see them as one indivisible decision. Here the thread finishes both lines before it gives another request a turn. That works if every change goes through this thread and neither line can pause or call back into another request.

Run the test again. The new connection claims the bytes first. The original checks the current list when it resumes and gets refused. The photo never waits for the video. We now spend a token check even on an obvious conflict. An early check can still reject busy ranges cheaply if that's acceptable. A range that looked free still needs a final check.

## Give the original upload priority

Now the first request to start validation for a file gets first choice, even if its token check is slow. Replay the arrivals while the original is paused. Which requests should wait for it, and which can finish first?

Give each file a lock. Take it before checking the range and keep it through validation and the decision. Release it on every exit, including errors. A waiting request has to give the thread back so the original can resume. Now the original wins, the second waits and loses, and the photo still gets through. One lock for the entire server would delay the photo too.

**Move the second request to bytes 1000–1999.** It may have to wait behind the first, even though both should succeed. Check that both replies and both ranges survive. A lock per starting byte would avoid that wait. Restore the start to 500 and the two requests would take different locks for ranges that share 500 bytes. Two server processes with private locks would have the same problem.

## Optional · Check the boundary in code

Represent each range by its start and the first byte *after* it. Bytes 0–999 become `[0, 1000)`. Require `0 ≤ start < end ≤ file size` first. For two ranges in the same file, a conflict means `a.start < b.end` and `b.start < a.end`. Equality at the boundary lets the next writer start at 1000. Without the length check, even an empty range such as `[750, 750)` would appear to conflict with the original.

---

*Sources.* The upload is fictional. [A controlled one-thread test](../../../research/extensions/concurrency.md#temporary-holds) counted replies for a single slot per resource. The [interval rule](../../../research/knowledge/authority.md#both-requests-can-be-legitimate) and [boundary checks](../../../research/extensions/review/concurrency.md#checks) extend that reasoning to ranges. No file writes or restart recovery were tested.

[Concurrency and Execution](README.md) · [Full sequence · Contention and deadlock →](contention-and-deadlock.md) · [Route map](../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Short route · Cancellation and cleanup →](cancellation-and-cleanup.md)
