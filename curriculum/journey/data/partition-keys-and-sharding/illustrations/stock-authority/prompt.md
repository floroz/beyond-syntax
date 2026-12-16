# Two orders and one tent

Generate a no-props default React illustration in `Illustration.tsx`. The reader of [the essay](../../lesson.mdx) knows that returning a row with zero means a stock claim, no rows means no claim, and the sale requires a commit. Show why changing which writer checks the count alters what dispatch can promise.

Draw two numbered shop tickets, one or two Coast stock ledgers and a dispatch shelf with exactly one blue tent. Animate the paths from the tickets to the stock rows. Use the same positions throughout. In the first trial both arrive at one writer under Read Committed. Order 61 gets a row containing zero, 62 waits, then 61 commits. Rechecking gives 62 no row. Only 61 is confirmed. Restart with two shop writers at one each. Delay their messages until both transactions finish. Each independently returns a zero row and commits, leaving dispatch one tent short. Distinguish the tentative deduction from the final sale. Keep a single physical tent throughout.

Use the shared Sequence captions and transport, plain-language status labels and equivalent reduced-motion steps. Reserve space for the longest state, label the restarted trial, and inspect 320 px and desktop. No input should be required for the prose explanation or the ordinary playback.
