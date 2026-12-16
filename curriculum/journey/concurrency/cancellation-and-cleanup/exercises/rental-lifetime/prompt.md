# Which channels reach the mixer?

The reader has followed the early return and knows a cancellation request may lose to success. Let them change the piano rental policy with native pressed buttons labelled “Return at 50 ms” and “Hold until the read finishes”. Offer a separate “Request cancellation at 50 ms” checkbox. Keep the successful three-byte piano delivery and every other event time fixed. The cancellation request loses in this particular recording.

Draw a chronological strip. At 50 ms show the decision about A and whether cancellation was requested. At 51 and 54 ms identify the array just written to. Label these snapshots “After write” so that readers can see which contents survive from the previous write. Use indigo for piano and gold for drums, with names on both. At 55 ms draw the two output channels as named, illustrative waveform strips, revealed across time. The wave shapes stand for sources, not measured samples.

Start with an early return. The drum driver writes A at 51 ms. The piano writes A at 54 ms. The mixer gets piano on the left and drums on the right. Holding A means the drums use B. Only A’s left half receives piano data. The mixer gets drums on both sides from B. Return A only after the piano reader saves its three bytes. Requesting cancellation changes the pending status and explanation, never the successful read in this run.

Make all four combinations reversible and keyboard accessible. Announce both output and cause with each decision. Keep the timeline legible at 320 px. Under reduced motion show the complete trace and waveforms immediately.
