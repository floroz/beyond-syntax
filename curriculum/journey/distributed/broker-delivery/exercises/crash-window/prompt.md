# Stop the worker between writes

Implement a browser-only no-props `Exercise.tsx` here after [the guarded SQL update](../../lesson.mdx). The reader has seen a worker crash with the lunch already counted. Put the write plan and the crash in their hands. Include the two separate write orders and the new single transaction. Make the crash point follow the learner along a short sequence of writes. Mark what committed in words, keep the surviving total and next offset visible, then calculate the replacement’s work and the final total. A changed order should preserve the intervening crash when possible.

Start with $0 and next 41. Ignore later expenses. Process one worker at a time with all entries retained. With separate stores the broker owns the saved position. Crashing between writes leaves $20 and 41 after the addition first, $0 and 42 in the other order. Recovery adds $20 only from position 41. Both finish at 42, one with $40, the other with $0. Before both writes or after both writes the final total is $20. The guarded database transaction owns both fields. Only interruption before or after its commit is possible, with $20 after recovery either way.

Start on a useful outcome. Keep choices freely reversible, keyboard operable and readable at 320 px. Announce what the replacement does and why. Use a settled marker with reduced motion and no scoring.
