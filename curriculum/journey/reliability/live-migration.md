# Live migration · Can the new copy ever catch up?

The booking store needs a longer maintenance window than the desk can tolerate. You can move one venue first. Store A handles every booking while B loads a snapshot, a picture of A taken at one point. A separate log records changes in order. Only A may make decisions during the copy.

At 08:00 the snapshot is loaded. B has 1,800 changes left to apply and verify. At the measured rehearsal rate it can do 30 per second alongside normal traffic. A produces 24 per second until 08:04, then 36 per second through the morning rush. Assume steady rates, one ordered stream and no other work.

**Pick a plan.** Keep copying until 08:05, ask the desk for a brief pause at 08:04, or wait for the quiet afternoon. The desk can spare 15 seconds at 08:04. Allow five seconds for stopping writers, verifying the final position and restoring usable service. Assume no additional changes after the pause starts. How many changes can you afford to leave for the pause?

## Count the work arriving behind you

With the desk open, each second erases six changes from the backlog. Four minutes remove 1,440. At 08:04 there are **360 left**. Stopping every producer gives B ten seconds to clear 300. You'd need 12 seconds for the changes alone, or 17 in all. Leaving A open another minute increases the gap to 720.

Keep A serving this morning. If the measured rates return to 24 and 30, allow at least another minute per 360 outstanding changes. Check whether holding the log until then would fill the source disk. Starting a fresh copy later may cost less than keeping this one alive. Tomorrow, finishing the same base load 20 seconds earlier with the same backlog at the quieter rate leaves 240 at the pause, eight seconds of replay and two seconds of slack. An extra 61 changes would exceed that margin. Even one change after the final check invalidates the handoff. Test reopening with the waiting customers before relying on five seconds.

## The interrupted copy

The afternoon rehearsal reports zero outstanding changes. The copier crashed once. Its progress display uses the highest change number any worker finished. Compare these complete booking lists for one hour at the same intended stopping point. Numbers are room revisions, separate from the shared log position.

| A | B |
|---|---|
| Room 1, cancelled at 18 | Room 1, confirmed at 17 |
| Room 2, confirmed at 9 | Room 3, confirmed at 4 |

Would you resume after the highest number, repair just Room 1, or rebuild? Predict what the clerk will do wrong after each shortcut.

Skipping ahead leaves Room 1 occupied after cancellation. Repairing only Room 1 still lets the clerk double-book Room 2 and turn customers away from an empty Room 3. Both lists have two rows. A stalled worker can leave a hole below the highest number. A late snapshot row can also overwrite a cancellation already applied. Running that same copy twice repeats the damage.

With only these records, rebuild. Resume instead if you can prove the base was complete, find the last log position with **every earlier effect saved**, and safely replay everything after it. Preserve whole transactions and their retry records. Load the base before replay, or reject older writes even after deletion. If the missing interval cannot be recovered, take a fresh snapshot paired with a continuous log. The extra copying buys a known starting point.

Check independently enumerated identities in both directions. Compare the resulting lists, cancellations, amounts and answers to repeat requests at the same position. Then try the next booking privately. A copied set of rows can still leave the next generated identifier colliding with an existing one.

*Evidence.* The desk rates and rows are invented. The [migration investigation](../../../research/investigations/migration.md#establish-what-the-two-copies-mean-at-the-same-instant) covers restart and comparison. The [critical review](../../../research/review/histories.md#migration) explains why a brief pause also needs a test under returning traffic.

[Reliability](README.md) · [Next, spend the maintenance window →](cutover.md)
