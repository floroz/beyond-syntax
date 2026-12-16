# Draw each outstanding request as it happens

Create a no-props `Illustration.tsx` next to this brief. Show the instant when contention becomes an observable deadlock. The reader knows that East transfers from card 14 to 27 and West from 27 to 14. Each takes its source lock first and releases both only after the credit moves.

Draw the two arcade passes with the same ten credits throughout. Pin them under the holder’s name and a lock, or an explicit unlocked label. Make East’s request curve above both cards toward the holder on the right, and West’s below toward the holder on the left. Label each arrow in words with the waiter and requested number. Use original arcade artwork and contrasting indigo arrows on the reader’s paper.

Use shared Sequence playback. Start with East paused holding 14. West takes 27. West then asks for 14, adding one wait. Only when East resumes and asks for 27 should the returning arrow complete the cycle. No automatic recovery or balance changes. Keep both holders legible and the drawing still between steps. Explain each wait in the caption, including why two held locks alone do not prove a cycle. Preserve stepping, replay and the same settled diagram at 320 px and with reduced motion.
