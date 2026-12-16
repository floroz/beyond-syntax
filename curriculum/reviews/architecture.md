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
