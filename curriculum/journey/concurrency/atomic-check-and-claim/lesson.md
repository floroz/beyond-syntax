# Atomicity and locks

A video uploader opens a second connection when the first is slow to get a reply. The original is still waiting for permission to write the first thousand bytes. The new one asks to start at byte 500. Both will use any permission they get.

Your server lets several connections write to the same file at once. There's one rule. **For any byte of any file, at most one connection may hold a live “Go ahead.”** Once a connection gets that reply, it can start writing immediately.

## Review three lines

One thread runs the server. It can switch requests while waiting for the account service to check a token. The server keeps an initially empty list of claims in memory. All tokens in this test are valid. No claim expires or gets released.

```text
if the range overlaps a claim on this file, refuse
wait for the account service to check the token
if valid, add the claim to the list and reply “Go ahead”
```

Draw a line for each file. Give each connection a separate slip of paper. Record every new claim on the line and every reply on the recipient's slip. The ranges include both ends.

1. Ask for video bytes 0–999. Pause the original connection during validation.
2. Ask for video bytes 500–1499. Let the new connection finish.
3. Ask for photo bytes 0–999. Let that connection finish too.
4. Resume the original connection where it left off.

**Who can write byte 750 of the video?** Try again with a lock around each list access. Only one request at a time may hold the lock. It releases the lock as soon as it finishes reading or writing the list. Which step, if any, has to wait now?

<details>
<summary>Interactive experience · Collect the permissions for byte 750</summary>

Start with empty video and photo rulers beside the three lines of code. Give each request a pointer to its next line. Let the reader pause the original at validation, run the other two and resume it. A write adds a band to a ruler. Sending a reply puts a copy of the permission in the recipient's hands.

Pick a file and move the cursor along its ruler or enter a number in *Go to byte*. Highlight every reply covering that byte. Keep the two files' coordinates independent. On replay, bracket the read and write separately with the lock and show each acquisition and release. This browser model steps through invented requests on one thread. Reset clears both claims and replies.

</details>

The second connection finds an empty list and gets permission. The photo gets its own go-ahead. When the original resumes, the only question left is whether its token is valid. **Both video connections can write byte 750.** The photo's byte 750 belongs to another file.

Every list access already happened one at a time. The trouble is how long the original relied on the answer it got from the first line. Even replacing the newer claim in the list couldn't take back the reply in the other connection's hands.

## Which connection should win?

Either video connection may win for now. The photo must be able to proceed during the wait. You can move the overlap check or keep a lock across several lines. A request waiting for a lock gives the thread back so other work can continue.

**Mark the last place you'd check the list before adding a claim.** Replay the arrivals. Only the original validation pauses. Which replies can you send before it resumes?

Now promise first choice to the connection that starts validation first for a file. Choose a lock for the whole server, for each file or for each pair of file and starting byte. Keep it from the check through the decision. **Which choice lets the original win while the photo goes through during the wait?** Try moving the second video request to 1000–1999. Who still has to wait?

<details>
<summary>Interactive experience · Move the check or stretch the lock</summary>

Restore the three requests and empty rulers. Let the reader move validation before the check, or stretch a single lock from the initial check through the decision. For the lock, choose the whole server, a file or a file and starting byte. Display the key beside its holder. Park a blocked request on the line it still needs to run and let the next arrival take a turn.

Only the original validation pauses. Resume it and follow each request to its reply. At each lock release, give the next turn to the earliest waiter for that lock. Keep the order of validation starts beside the grants. Move the second range along the ruler or choose *Start at 500* or *Start at 1000*. Keep its length fixed at 1,000 bytes within a 2,000-byte video. Each change replays the same local arrivals from scratch. Show which requests are waiting when the photo arrives and what each still needs.

</details>

If either may win, I'd validate first and make a fresh decision when the answer comes back.

```text
wait for the account service to check the token
if invalid, refuse
if the range overlaps a claim on this file, refuse
add the claim to the list
reply “Go ahead”
```

Now the second connection claims 500–1499. The original sees that claim when it resumes and gets refused. The photo goes through during the wait. We pay for validation even on an obvious conflict. An early check can still reject busy ranges cheaply if that's acceptable. A range that looked free still needs the final check.

The last check and the addition must be **atomic**. Other requests must see them as one indivisible decision. Here every change goes through one thread and neither line can pause or call back into another request. A second writer on another thread would break that argument.

## The price of first choice

For priority, I'd take a lock for the file before checking the range and keep it through validation and the decision. Release it on every exit, including errors. Now the original wins. The second connection waits and loses. A single server-wide lock would make the photo wait too.

With the second start at **1000**, the two video ranges sit side by side. Both connections get permission, but the second still waits for the first. That's the cost of protecting the whole file.

A lock per starting byte looks appealing until you move the start back to 500. The requests take different locks even though they share 500 bytes. Two server processes with private locks could make the same conflicting promises. Whichever rule you pick, every pair of competing writers needs to meet at the same decision.

## Optional · Check the boundary in code

Represent each range by its start and the first byte *after* it. Bytes 0–999 become `[0, 1000)`. Require `0 ≤ start < end ≤ file size` first. For two ranges in the same file, a conflict means `a.start < b.end` and `b.start < a.end`. Equality at the boundary lets the next writer start at 1000. Without the length check, even an empty range such as `[750, 750)` would appear to conflict with the original.

---

*Sources.* The upload is fictional. [A controlled one-thread test](../../../../research/extensions/concurrency.md#temporary-holds) counted replies for a single slot per resource. The [interval rule](../../../../research/knowledge/authority.md#both-requests-can-be-legitimate) and [boundary checks](../../../../research/extensions/review/concurrency.md#checks) extend that reasoning to ranges. No file writes or restart recovery were tested.

[Concurrency and Execution](../README.md) · [Full sequence · Contention and deadlock →](../contention-and-deadlock/lesson.md) · [Route map](../../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Short route · Cancellation and cleanup →](../cancellation-and-cleanup/lesson.md)
