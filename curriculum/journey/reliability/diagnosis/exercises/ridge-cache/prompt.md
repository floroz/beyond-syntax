# Choose the evidence that separates two histories

The [hiker’s trace](../../lesson.mdx) establishes that the cache supplied Open · 66. It cannot say why. Put two possible replays side by side. Keep the underlying failures fixed while the reader changes what gets logged. Do not give them a time slider or an opportunity to change the cache algorithm.

Both replays start with the ranger’s application sending an instruction to remove versions below 67. A receives the instruction, stores P3’s 66, serves 66 and then applies the removal. B receives and applies the removal, then stores P3’s 66 and serves it. Keep the highlighted read visible at all times. Reveal selected events in each cache’s local order without numbering gaps that would give away hidden events. Keep the sending record separate from both local histories.

Start with only the read visible. Provide independent, reversible choices for the sender log, the order of writes and removals relative to the read, and the arrival of the instruction at the cache. With either or both endpoints but no operation order the same records fit both diagnoses. With the operations visible, A acted late and B allowed a stale write after removal. Only adding the arrival to A’s operations locates the wait inside the cache.

Use the shared checkbox and live feedback, a compact ordered log with original event labels and small icons, restrained motion on new evidence, and a stable read highlight. Check all eight combinations, keyboard operation and legibility at 320 px with reduced motion. Give the same reasoning in prose for readers who skip the controls.
