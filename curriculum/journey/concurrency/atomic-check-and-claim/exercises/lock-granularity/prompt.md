# Investigate lock scope and adjacent ranges

Create a local React exercise beside this brief. The reader already knows the overlap bug. The new requirement gives the first video connection priority while preserving progress on an unrelated photo. Use the original check, validate and add sequence with a lock held throughout. Start with “Per file”, then let readers select “Whole server” and “File + start”. Each choice reruns the same arrivals.

Place two 1000-byte video ranges on one 0–1999 scale. Keep the first at 0–999. Drag the second start between 0 and 1000 in single bytes, with presets for 500 and 1000. Show both inclusive ranges and hatch the exact intersection. Identify two requests on one video. Keep the count beside the range controls. Mark the right edge of the overlap even if the hatching is narrower than one pixel, then remove the mark at zero. Compare what the second video and photo can do during the first validation with each final reply. Both tokens and the photo token pass. Independent checks finish while the first is paused. Its earlier overlap check is never repeated.

At 500, per-file locking delays and then refuses the second but lets the photo finish. Whole-server locking delays the photo too. File plus start lets both video connections claim the overlap unless starts match. At 999 check the one-byte conflict. At 1000 every policy grants both, but only separate lock keys avoid the wait. Show why the first still gets its grant in the unsafe case.

Use native pressed buttons and a labeled keyboard slider. Keep the immediate visual feedback, text outcome, legible controls and ability to revisit every run on phones and with motion reduced. No network, scores or required actions.
