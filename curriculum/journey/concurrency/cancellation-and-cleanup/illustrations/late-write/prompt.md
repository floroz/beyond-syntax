# Follow one rental into the drum track

Explain how non-overlapping writes can corrupt a recording. The reader knows that the mixer expects a six-byte stereo frame and has seen the times of one possible recording. Draw an indigo piano keyboard and ochre snare over one persistent rental. Show left and right banks of three slots. Each P or D identifies the writer of a single byte. The mixer’s output sits below, separate from the rental. Distinguish readiness from ownership.

At 0 ms the piano read is pending. At 50 ms the rental goes back to the pool. Leave a dashed link from the pending piano read. At 51 ms the drums rent those same slots and write all six, shown as DDD on both sides. At 54 ms the piano driver writes three, then reports success. Replace only the left bank with PPP. At 55 ms copy what is there to the drum track. Show “Left · Piano” and “Right · Drums”. The letters identify sources, never literal audio values. Keep both instruments visible and the six slots in place.

Carry the write count down each live connection before settling the changed bytes. Use shared sequence captions to explain each event independently of the picture. Manual steps, replay, pause and reduced-motion steps must give access to all settled states. Check at 320 px that labels and slot divisions remain clear.
