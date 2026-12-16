# Concurrency and Execution review

## Manuscripts

Two rounds of independent model simulations paired a practicing engineer new to the subject with an experienced instructor. Each read the introduction and all five lessons as standalone texts, with editorial notes and media removed. No human learners participated.

### First reading · `f860322`

Both readers asked who could dispatch the report while the event loop was blocked and which buffer received the next audio read after the rental went back. The instructor also pointed out that an expired view could become unreadable. The wrong destination depends on a scanner whose old views still read its reused array.

In `6eecc09` an independent dispatcher can reach the worker, the threads coordinate access to build history and the reader writes the rest of the frame into private storage. The scanner keeps its four bytes for the whole shift. The lock examples specify how validation priority works and what the transfer service can cancel.

### Second reading · `6eecc09` and recheck of `21d94b2`

The new reader could predict a 119 ms finish from a 79 ms start, a three-transfer cycle and how much storage 50 views of one manifest retain. Both looked for evidence of the full 122 ms run in a table whose process row ended at 54 ms. The instructor also questioned whether deferring a live read could lose audio.

The final revision shows when the controller received the report completion and when it received both completions. It applies the last-use rule to private buffers, restricts deferred reads to sources that can pause safely and distinguishes a visible cycle from the earlier point when the next lock request is inevitable. Both reviewers reread the full text and found no remaining material issue. The timing figures were checked against the existing experiment record. We did not rerun the historical interpreter or test a microphone driver.

The archived introduction and five lessons match the previous edition byte for byte. Chrome checks at 320 and 1280 px covered switching editions, following the original sequence and matching headings and exercise counts. The revised prose passed the project checks and is ready for visual production.

**Human check.** Give an engineer a blocked request dispatcher and an idle worker. Ask what must change before the worker can help. Then have them trace a partial read after pressing Stop and identify who may touch each array.
