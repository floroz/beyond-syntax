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

## Rendered lessons

Two fresh pairs of independent model simulations reviewed the introduction and all five revised lessons in Chrome. Each pair included a practicing engineer and an instructor. They inspected desktop and phone screenshots, changed the experiments and tried replay and reduced motion. No human learners participated.

### First pass · `9727eea`

Both readers could trace the second wait that traps the kiosks and the two views that send parcel 381 to OSLO. At 320 px a single disputed byte looked like two adjacent ranges. The keyboard focus ring crossed the second range. At 360 px the benchmark table clipped the marker heading, hiding what disqualifies the fastest run. Both readers warned that “Writes” could suggest the piano and drums wrote together at 54 ms.

The instructor also saw all five diagrams advance while their captions and controls were still below the screen. In `f38474d` playback waits for the lower part of the figure to come into view. A height limit lets tall figures play on short screens.

In `811ace2` the range controls identify two requests on one video and mark even a one-byte collision. The timing example states the instant delivery assumption and fits all four columns at 320 px. The audio comparison names the event that ends the read and shows array contents after each write. Pausing mid-write confirmed the drum bytes stay in view until the piano replaces the left channel.

### Second pass · `811ace2` and recheck of `e23256e`

The new pair explained why 79 ms beats the deadline and 80 ms misses, why ordering locks still lets West debit 27 and how copying on entry preserves LIMA. The reader expected a cancellation request to protect the drum track, then saw the successful late write and chose to keep the rental.

Both noticed that the upload slider’s 500 appeared under byte 1000. In `e23256e` its handle follows the start of the second range. Presets at 999 and 1000 let a reader compare the boundary by touch. Both reviewers checked the corrected screenshots at 320 and 1366 px and found the scale clear.

The project check and all 16 scoped Chrome tests passed on the final revision, including skip paths and automated accessibility checks on the production build. Separate desktop and phone walks covered partial visibility, replay and switching to reduced motion on all ten shared illustrations in Architecture and Concurrency.

**Human check.** On a narrow phone the mixer output can require scrolling away from the controls. Watch whether an engineer can follow arrays A and B through that scroll. Move the final report to 70 ms. Ask when the reader can return A and what must happen to the three bytes first.

## Code examples · `d38915f` and recheck of `adb2a04`

An independent learner and instructor, both model simulations, traced the nine TypeScript examples in the introduction and five lessons. In Chrome they checked the timing and the controls against the code. Starting at byte 999 still gave two writers access to one byte with a lock per starting position. A successful read of three bytes after cancellation still mixed piano and drums when the rental went back early.

Both spotted that the highlighter made `from` look like a keyword in the lock calculation. The revision uses `source` and `destination` and an explicit branch. They rechecked it at 320 px and could trace West taking 14 first while still debiting 27. The review covered the rendered examples and their stated assumptions. It did not repeat the interpreter measurements or test an audio driver.

**Human check.** Give an engineer the scanner signature alone. Ask which guarantee they would need before putting the returned view on a queue, then ask where they would make a copy.
