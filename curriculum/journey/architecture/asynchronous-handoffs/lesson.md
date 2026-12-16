# Asynchronous handoffs

Your accountant can already open the tax document you just uploaded. On your screen, the spinner on *Save* keeps turning. The portal is waiting for an email company to accept a receipt for the upload.

How soon could the portal let you close the tab?

## Stop at the word *Saved*

The portal wants to show *Saved* within **50 milliseconds** of receiving the whole file. Once it does, your file must survive a restart. The portal also owes you a receipt. It must keep trying until the email provider accepts the message or a member of staff takes over the unresolved case.

Imagine two places to leave the instruction to send. You can put it on a list in the program's memory or save a pending email record in the same transaction as the file. A transaction makes the two writes permanent together or discards both. The portal only sends mail for pending instructions.

**Choose what must be in place before you reply.** Stop the program the instant the browser shows *Saved*, before any mail goes out. On restart, point to the record that tells the portal what to do next.

<details>
<summary>Interactive experience · Restart while the receipt is still due</summary>

Put the upload beside an email instruction containing the recipient, message and mail ID. Choose where to keep the instruction. Step through saving the file and replying. On *Restart*, clear the program's memory and leave the store intact. Let the reader inspect what a search for pending instructions returns.

Rewind to just before the transaction commits and stop there instead. Show the surviving records and the browser's last message together. This local browser model starts each run empty and assumes the store survives the program's exit.

</details>

Cross out everything in memory. With only a file on disk the accountant can keep working, but the portal has no instruction to find. Waiting until after the reply to add the instruction leaves another gap where a crash can lose it.

I'd commit the file and the pending email together. A stop before that commit leaves neither record and no success reply. After it, the portal can recover the recipient, the exact message and a unique mail identifier. A separate upload reference lets the browser check on the file if the connection breaks.

## Put the wait on a timeline

Now choose when to reply.

- A **synchronous** handler commits both records, calls the provider, records acceptance and then replies.
- With an **asynchronous handoff**, the handler replies on commit. A worker picks up the pending record and does the rest. The worker can run inside the same program.

In both designs only one sender works on each record at a time. Both search for unfinished records on restart.

A payslip arrives at 0 ms and a donation statement at 200 ms. Each commit takes 10 ms. Sending starts immediately and the provider takes 100 ms to accept. Ignore the duration of local completion writes and browser replies, but keep them in order.

**Pick a reply point for the 50 ms target.** Draw a line at 310 ms, just after the second acceptance and before the portal records it. Stop the whole program there. Which replies reached the browser? How many receipts will the portal find pending?

<details>
<summary>Interactive experience · Stop between acceptance and proof</summary>

Lay out browser, portal and provider tracks on one clock. Choose the reply point and step through both uploads. Mark each browser deadline relative to arrival. Show events at the same millisecond in order. Freeze after the second provider acceptance and before the local write. Compare reply times with the other design from a clean start.

Replay with the stop at 210 ms, after the second commit and any immediate browser reply, just before sending. At restart put the two local stores side by side, hiding the provider tracks. At 500 ms either leave the row pending in both runs or resend it in both. Reveal the provider tracks and step to 600 ms. Compare distinct acceptances with the portal's proof for each file. Rewind to restart and try the same action with the provider remembering mail IDs.

Use a local event sequence with the times above. Initially the fictional provider accepts every send as new. With memory on, it returns its prior acceptance for the same mail ID and identical body within 24 hours. The browser sends no real mail. Reset clears both histories.

</details>

The direct handler replies to the first upload at **110 ms**. The second connection breaks before its reply. The worker design gets replies out at **10 and 210 ms**, ten milliseconds after each arrival. Both files are safe either way. Each send still takes 100 ms.

Now count the pending rows. The first receipt came off the list at 110 ms. The second went on at 210 ms. At 310 ms the provider has accepted both, but the portal has proof of only one. Either design recovers **one pending receipt**.

## Would you send it again?

Run it again and stop at 210 ms, after the second commit and any immediate reply, just before sending. Keep only the portal's records from each restart. Cover the times and the provider's history. Assume the provider treats every send as new.

**Can you tell which run needs another send?** Pick one action for both runs at 500 ms. Leave the row alone or send again. Uncover the provider's history and count how many times it will have accepted the second receipt by 600 ms.

The portal has the same pending row in both runs. Leave it alone and the earlier stop leaves the second receipt unsent. Send again and the later stop gives the provider two copies.

Suppose the provider remembers completed requests for 24 hours. An identical request with the same mail ID gets the original acceptance back. **Repeat the pending request at 500 ms. What will each side know at 600 ms?**

In the earlier stop, the repeat gives the provider its first chance to accept the second receipt. In the later stop, it returns the acceptance the portal missed. Either way the portal can clear the row at 600 ms. The provider has **two distinct acceptances** across the two files.

After 24 hours that protection may be gone. If a duplicate matters, stop automatic retries and have someone check the provider's records. Even a confirmed acceptance only means the provider has taken responsibility for the message. It might still bounce.

## Would you keep the worker?

Try the payslip alone. The worker now waits 400 ms after commit before it picks up the receipt. **When does the browser see *Saved*? When does the provider accept?** Which clock would warn you if the worker stopped altogether?

I'd use the worker for the 50 ms target. The browser still sees *Saved* at 10 ms, saving 100 ms on the first reply. Acceptance moves to **510 ms**. Watch how long the oldest receipt has been waiting and decide who handles stuck ones.

Suppose every successful reply now has to include the provider's message ID. The browser has to wait for acceptance even if a worker does the sending. I'd try the direct call again for simplicity. With these timings either design needs a longer deadline. If the call times out, show the file as saved and the receipt as unconfirmed.

---

*Sources.* The portal is fictional. Its [worked timings](../../../../research/extensions/architecture.md#direct-or-deferred-mail) are illustrative. In [20 local restart trials](../../../../research/extensions/architecture.md#restart-check) with a simulated provider, only deferred callers got the second reply before exit. The simulation remembered identifiers indefinitely. [Resend documents a 24-hour window](../../../../research/extensions/architecture.md#reading-notes). [CSNET's mail investigation](../../../../research/investigations/uncertain.md#who-may-discard-the-last-copy) describes real duplicates when acceptance was uncertain.

[Software Architecture and Design](../README.md) · [Full sequence · Process and service boundaries →](../service-boundaries/lesson.md)
