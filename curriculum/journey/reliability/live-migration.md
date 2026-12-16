# Live migration · Can the new copy ever catch up?

The booking store needs a longer maintenance window than the desk can tolerate. You can move one venue first. Store A handles every booking while B loads a snapshot, a picture of A taken at one point. A separate log records changes in order. Only A may make decisions during the copy.

At 08:00 the snapshot is loaded. B has 1,800 changes left to apply and verify. At the measured rehearsal rate it can do 30 per second alongside normal traffic. A produces 24 per second until 08:04, then 36 per second through the morning rush. Assume steady rates, one ordered stream and no other work.

**Pick a plan.** Keep copying until 08:05, ask the desk for a brief pause at 08:04, or wait for the quiet afternoon. The desk can spare 15 seconds at 08:04. Five of those seconds are needed to stop writers, verify the final position and change routes. How many changes can you afford to leave for the pause?

## Count the work arriving behind you

With the desk open, each second erases six changes from the backlog. Four minutes remove 1,440. At 08:04 there are **360 left**. Stopping every producer gives B ten seconds to clear 300. You'd need 12 seconds for the changes alone, or 17 in all. Leaving A open another minute increases the gap to 720.

Keep A serving this morning. If the measured rates return to 24 and 30, allow at least another minute per 360 outstanding changes. Check whether holding the log until then would fill the source disk. Starting a fresh copy later may cost less than keeping this one alive. Tomorrow, finishing the same base load 20 seconds earlier with the same backlog at the quieter rate leaves 240 at the pause, eight seconds of replay and two seconds of slack. A job that keeps writing during the pause can consume that margin.

## The interrupted copy

The afternoon rehearsal reports zero outstanding changes. The copier crashed once. Its progress display uses the highest change number any worker finished. Compare these extracts at the same intended stopping point.

| A | B |
|---|---|
| Room 1, cancelled at 18 | Room 1, confirmed at 17 |
| Room 2, confirmed at 9 | Room 3, confirmed at 4 |

Would you resume after the highest number, repair just Room 1, or rebuild? Predict what the clerk will do wrong after each shortcut.

A count of two conceals a lost booking and a phantom one. Fixing those identities still leaves the clerk honoring a cancelled booking. A stalled worker can leave a hole below the highest number. A late snapshot row can also overwrite a cancellation already applied. Running that same copy twice repeats the damage.

Resume from the last **continuous** sequence known to have been saved together with its effects, provided the log covers every change from the snapshot onward and repeats are safe. Load the base before replay, or reject older writes even after deletion. If the missing interval cannot be recovered, take a fresh snapshot paired with a continuous log. The extra copying buys a known starting point.

Check independently enumerated identities in both directions. Compare the resulting lists, cancellations, amounts and answers to repeat requests at the same position. Then try the next booking privately. A copied set of rows can still leave the next generated identifier colliding with an existing one.

*Evidence.* The desk rates and rows are invented. The [migration investigation](../../../research/investigations/migration.md#establish-what-the-two-copies-mean-at-the-same-instant) covers restart and comparison. The [critical review](../../../research/review/histories.md#migration) explains why a brief pause also needs a test under returning traffic.

[Reliability](README.md) · [Next, spend the maintenance window →](cutover.md)
