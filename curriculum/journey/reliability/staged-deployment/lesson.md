# Staged deployment

You sign up for library alerts in Welsh. The welcome message should tell you, in Welsh, which branch you've chosen. The team has just changed how the service selects a translation.

For the first three minutes, one signup in ten goes through the new version. This small initial release is called a **canary**. Three people have tried it. All three got the right message.

**Would you expand now? Pick one thing to check in those three deliveries first. What would you need to see before trusting the new sender with a Welsh signup?**

<details>
<summary>Interactive experience · Open the first three envelopes</summary>

Start with three delivered envelopes. Open each to compare the saved language and library branch with the message and sender version. Expand the view to the first three rows of ten signups. Link each envelope to position 1 in its row. Select the Welsh preference in minute 1 to inspect which sender handled it.

Choose to expand at minute 3, hold the live sample at position 1 or send a Welsh signup through the new sender to an isolated inbox. For either live choice, follow the next Welsh signup in minute 4 to its envelope. In the test, show the letter beside its request, outside the live counts. For this invented fault the new sender always uses English and preserves the branch. Rewind locally to inspect another choice with the same arrivals.

</details>

On the signup sheet, the three new deliveries all went to English readers. The sole Welsh reader got a correct letter from the **old** sender. The team has evidence that the default works. It still needs to see the new code select a translation.

I'd send a Welsh test to an isolated inbox before expanding. Here that letter comes back in English. Check the actual language and branch, the saved preferences and what happens if the send runs twice. A successful signup alone wouldn't have caught the error.

## Count the wrong messages

Rewind to before anyone ran a test. Ten different people sign up each minute, numbered 1 to 10 in arrival order. Minutes run from 0 through 9. The canary always takes person 1. Only person 10 in minutes 1, 4, 5 and 8 chooses Welsh. Everyone else chooses English.

The new sender uses English for everyone. The old one works. A wrong delivery triggers an alert at the end of its minute. The team freezes expansion immediately, then needs one more full minute to stop new signups reaching that version.

**Predict how many wrong letters go out if everyone switches at minute 0, 3 or 6. Which people, if any, would the canary protect if every new delivery failed immediately?**

<details>
<summary>Interactive experience · Draw the stopping minute on the signup sheet</summary>

Use the ten-by-ten sheet above. Set a switch minute or hold position 1 alone for the entire run. Reveal each row in turn, marking who used each version and which messages were wrong. Draw the alert at the row's end and outline the next full row as “stopping.” Keep the previous routing during that row and move everyone back to the old sender afterward.

Pin a run and change just the defect to immediate failure for every new-version signup. Compare the affected names and counts on the two local sheets. Selecting a name shows its minute, language, route and outcome.

</details>

On paper, mark the first Welsh position reached by the new version and include the whole next row before you stop counting.

| Everyone switches at | First wrong message | Last minute on the faulty version | People affected |
|---|---|---|---:|
| Minute 0 | Minute 1 | 2 | 1 |
| Minute 3 | Minute 4 | 5 | 2 |
| Minute 6 | Minute 8 | 9 | 1 |

Expanding at minute 3 protects the first Welsh speaker. It also delays discovery until two Welsh signups arrive a minute apart. The second slips through while the team is stopping the release.

Holding the canary at position 1 never exposes a Welsh speaker on this schedule. Waiting longer gives us more examples of the default. In live traffic I'd limit how many translated messages the new version can send and verify some before expanding.

Change just the defect so every new-version signup fails immediately. A direct switch affects 20 people in minutes 0 and 1. The canary affects **two**. Even its first signup can now warn you in time.

## Signup succeeds. The message comes later.

In a separate trial, the new version schedules one message per signup. Every scheduled message fails four minutes later. Halting signups leaves those jobs in the queue. The alarm still arrives at the end of the minute in which a failure happens.

**Suppose you expand at minute 3. When will signups stop reaching the new version? At that instant, how many of its messages will have failed and how many will still be waiting?** Try holding at one signup per minute until you've seen the first delivery result. Which part of the count changes?

<details>
<summary>Interactive experience · Stop the sender with letters still waiting</summary>

Choose to expand at minute 3 or wait for the first result. Start a fresh local queue. File each minute's new messages under its delivery minute, four rows later. Step until the alarm, then through the full stopping minute. Freeze the picture before the next delivery. Keep separate counts of scheduled, failed and waiting messages.

Pin the queue and replay the other release plan. Match the first two failures across both plans and trace any extra waiting messages back to their signup minutes. For either plan, try isolating the waiting jobs or letting them run. Follow each identifier to its failure or to the list awaiting repair.

</details>

The first failure comes at the end of minute 4. Intake stops at the start of minute 6. By then you've scheduled one message in each of the first three minutes and ten in each of the next three, **33 in all**. Only the two from minutes 0 and 1 have run. If you can isolate the remaining **31** immediately, you can still repair them. Keep their identifiers and check which sends already left the system before trying again.

Holding the small release through the first result and the halt queues **six**. You still see two failures by the time you stop. This time only **four** messages need rescuing. A direct switch would have queued **60**. All of them eventually fail unless someone intervenes.

## Optional · What does waiting cost?

A good fix reaches 27 fewer people during a three-minute stage. Before spending that time, decide what you'll count. How many people selected a translation, reached the new code, ran the changed step and actually received the right alert? Compare with the old version over the same period. Watch total delivery time too. A database shared by both versions can slow them down together.

Suppose the new version writes a language code the old sender can't read. Running them together creates the failure. A simultaneous switch can avoid it only if no old sender or delayed work needs the old format. Teaching every sender to read both formats first lets you test on a small group again.

---

*Sources.* The [simulated releases](../../../../research/extensions/reliability.md#staged-deployment) and [checked exposure counts](../../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) use fixed arrival orders and deterministic faults, adapted here to translations. [Google's guidance and Cloudflare's outage account](../../../../research/extensions/reliability.md#reading-notes) describe limits of testing and sampling. The numbers here come from the simulation.

[Reliability and Production Engineering](../README.md) · [Full sequence · Live migration →](../live-migration/lesson.md)
