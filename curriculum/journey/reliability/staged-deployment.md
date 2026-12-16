# Staged deployment

You sign up for library alerts in Welsh. The welcome message should tell you, in Welsh, which branch you've chosen. The team has just changed how the service selects a translation.

For the first three minutes, one signup in ten goes through the new version. This small initial release is called a **canary**. Three people have tried it. All three got the right message.

Before you send everyone through, you check the language breakdown. All three chose English, the default. The one Welsh signup went through the old version.

**Would you expand now? If you wait, what result are you waiting for?**

## Count the wrong messages

Try your decision on this invented schedule. Ten different people sign up each minute, numbered 1 to 10 in arrival order. Minutes run from 0 through 9. The small release always takes person 1. Only person 10 in minutes 1, 4, 5 and 8 chooses Welsh. Everyone else chooses English.

The new version sends English to everyone. The old version works. Any failure, including a message in the wrong language, triggers an alert at the end of its minute. The team freezes expansion immediately, then needs one more full minute to stop new signups reaching that version.

**Predict how many people get the wrong message if you switch everyone at minute 0, expand at minute 3 or wait until minute 6.**

| Everyone switches at | First wrong message | Last minute on the faulty version | People affected |
|---|---|---|---:|
| Minute 0 | Minute 1 | 2 | 1 |
| Minute 3 | Minute 4 | 5 | 2 |
| Minute 6 | Minute 8 | 9 | 1 |

Expanding at minute 3 protects the first Welsh speaker. It also delays discovery until two Welsh signups arrive a minute apart. The second slips through while the team is stopping the release.

I'd hold expansion and send a Welsh test signup to an isolated inbox. Check the actual language and branch, the saved preferences and what happens if the same send runs twice. In live traffic, limit how many translated messages the new version can send and verify some before expanding. Waiting forever for person 1 to choose Welsh would teach us nothing on this schedule.

Change just the defect. Every signup on the new version now fails immediately. A direct switch affects 20 people in minutes 0 and 1. The small release affects **two**. Even the first signup can warn you in time.

## Signup succeeds. The message comes later.

In a separate trial, the new version schedules one message per signup. Every scheduled message fails four minutes later. Halting signups leaves those jobs in the queue. The alarm still arrives at the end of the minute in which a failure happens.

**Suppose you expand at minute 3. When will signups stop reaching the new version? At that instant, how many of its messages will have failed and how many will still be waiting?**

The first failure comes at the end of minute 4. Intake stops at the start of minute 6. By then you've scheduled one message in each of the first three minutes and ten in each of the next three, **33 in all**. Only the two from minutes 0 and 1 have run. If you can isolate the remaining **31** immediately, you can still repair them. Keep their identifiers and check which sends already left the system before trying again.

A direct switch would have queued **60**. Holding the small release through the first result and the halt queues **six**. All of them eventually fail unless someone intervenes.

## Optional · What does waiting cost?

A good fix reaches 27 fewer people during a three-minute stage. Before spending that time, decide what you'll count. How many people selected a translation, reached the new code, ran the changed step and actually received the right alert? Compare with the old version over the same period. Watch total delivery time too. A database shared by both versions can slow them down together.

Suppose the new version writes a language code the old sender can't read. Running them together creates the failure. A simultaneous switch can avoid it only if no old sender or delayed work needs the old format. Teaching every sender to read both formats first lets you test on a small group again.

---

*Sources.* The [simulated releases](../../../research/extensions/reliability.md#staged-deployment) and [checked exposure counts](../../../research/extensions/review/reliability.md#independent-checks-and-editorial-decisions) use fixed arrival orders and deterministic faults, adapted here to translations. [Google's guidance and Cloudflare's outage account](../../../research/extensions/reliability.md#reading-notes) describe limits of testing and sampling. The numbers here come from the simulation.

[Reliability and Production Engineering](README.md) · [Full sequence · Live migration →](live-migration.md)
