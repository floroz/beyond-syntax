# Software Architecture and Design review

## Manuscripts

Each round paired two independent model simulations, a practicing engineer entering by a direct link and an instructor checking the mechanism and assumptions. Each read only the introduction and all five revised lessons, with illustrations, exercises and editorial notes removed. No human learners participated.

### First reading · `8ea2c0f`

The reader could explain why a support case leaves July due, yet had to guess how a retry would still identify July. Both reviewers found missing assumptions about which spreadsheet rows the check sees, when the mail retry window starts and which releases the freeze allows. The instructor also pointed out that a dead renderer cannot record its own failure.

In `d63b9dc`, the invitation provider gets the ID of an independent copy. The renewal and purchase examples retain their original references. The import checks against earlier saved rows in either order. The library comparison shows the Python handlers and separates the offline package observations from the fictional bill. The mailer saves its first attempt time and the renderer commits an attempt count before it can crash. The freeze applies to the web server alone.

### Second reading · `d63b9dc`

Both reviewers questioned the safety of a retry near the provider’s 24-hour limit. The decisive counterexample was an original request that arrives a day after a faster retry. Even a retry sent within a minute could then cause a duplicate.

In `3a55a26`, every copy carries one deadline that the fictional provider checks at acceptance. The lesson distinguishes this extra assumption from the documented retention window and gives a manual fallback. Both sending designs need a recovery routine. The same revision clarifies what releases the invitation copy, counts decisions per customer tap, flags concurrent edits and explains why stopping checkout from retrying cannot undo a sale.

### Third reading · `3a55a26` and final corrections

The reader correctly predicted rejection at the exact expiry and recalculated the queue with a slower renderer. The instructor identified two transfer risks. An untouched mail job has no attempt time, and some purchase references stop protecting retries after a delay or while a purchase is in flight. The final text stores enqueue time separately, checks expiry at acceptance, and limits repeats to the supplier’s actual guarantee. It also narrows the July promise, checks the invitation copy after deletion, compares a proposed stretch with every recorded stretch and explains why an interrupted job may be valid.

Both reviewers re-read the corrected introduction and five lessons and reported no material obstacle to independent reading. The text is ready for visual production. The historical package comparison rests on the existing local evidence. This review did not rerun the released Python packages.

**Human check.** Give a practicing engineer a pending email after an outage. Can they distinguish a never-attempted job from an uncertain send and explain what the provider must guarantee before another attempt? Ask separately whether moving the renderer into its own process would let them ship a fix during a freeze. Listen for the release policy and the format of jobs still waiting.

## Rendered lessons

Two fresh pairs of independent model simulations reviewed the introduction and all five revised lessons in Chrome. Each pair included a practicing engineer and an instructor. They read the rendered pages, inspected screenshots at desktop and 320 px widths, predicted changed outcomes and tried the controls, including replay and reduced motion. No human learners participated.

### First pass · `2b9efec`

Both could explain why identical timeouts conceal opposite July statements, why two callers disagree about a 14-minute break and how a single purchase becomes two sales. Both found an inert *Replay* on the first reduced-motion frame. At 320 px, the 823 px renderer comparison hid the first process when the controls were in view. In `9079fb3`, manual playback names the next action and disables *Start over* at the beginning. The renderer and handler comparisons now occupy 607 and 639 px respectively.

The delayed-original experiment taught duplicate prevention but drew attention away from the upload decision. In `7492ddf`, the main comparison varies worker pickup while keeping the direct call visible. The expiry protocol is optional. The recovery discussion distinguishes untouched jobs, uncertain sends and recorded confirmations.

### Second pass · `7492ddf` and recheck of `2c81f6b`

The new pair found that delaying pickup moved acceptance to 510 ms while *Saved* stayed at 10 ms. Stopping pickup left M7 pending. They distinguished expiry at hour 24 from forgetting at hour 30 and reproduced the 240-PDF backlog when capacity only matched demand.

The learner caught a line wrap that erased the visible indentation of a Python handler’s action. Both noticed the chart changed series colors on selection. The final revision shortens the Python names, tests line wrapping, moves the encoding details after checkout recovery, fixes each release policy’s line style and labels the retry clocks locally. Both reviewers checked the changes and the July lookup again. All nine targeted Chrome tests passed on the production build, including the skip path and automated accessibility checks.

**Human check.** At 320 px the July lookup can still require a short scroll, and a one-minute break difference is hard to see without the number. Watch whether an engineer finds the lookup and uses the minute controls unprompted. Ask what they would monitor if every upload met its target while receipts stopped arriving.

## Code examples · `a4cffa7` and recheck of `adb2a04`

Two independent model simulations, a learner and an instructor, read the introduction and all five lessons in Chrome. They traced seven examples at desktop and phone widths and changed the experiments. Both could explain why A12’s 15:10 start returns a single ten-minute break finding, why ending at 13:45 clears both callers and why the old renderer still fails after a rollback.

The instructor caught an assumption hidden behind `await`. Ignoring a result tells us nothing about what the provider accepted. The introduction now gives the success and failure contract for D7. The learner also wanted `declare` explained at the first billing call. Both rechecked those passages at 320 px. The Python example keeps the handlers in checkout order. This pass did not rerun historical Requests releases.

**Human check.** Ask an engineer to use the return value of `checkBreaks` to design an import report. Can they identify which information belongs in the finding and which decisions stay with the caller?
