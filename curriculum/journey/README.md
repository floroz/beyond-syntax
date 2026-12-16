# From one reservation to a service in production

A customer asks for the last room. Your service replies in 80 milliseconds. The customer books a train. What, exactly, have you promised?

Follow that promise from a single function to a live incident. Before each worked answer, pick a design and write down one result you expect to see. Then change one fact. **What would make you switch?**

## The service you'll meet

A desk clerk and a self-service client accept requests. A receipt means someone owes the customer a decision. A confirmation reserves a room for an interval, including its start and excluding its end. Two confirmations for the same room must never overlap. A service target for answering promptly allows some late answers. It gives nobody permission to sell a room twice.

Each case changes a few conditions. Some rooms need an instructor. Some bookings need deposits. An importer may write directly to the same store. Figures belong to the case that states them. Carry the promises and the questions forward, and check the new assumptions before reusing a calculation.

## At the end of the month

[The desk opens in eight minutes. Which bookings can you honor?](reopening.md) puts a stale room list, a delayed refund and an attractive rollback in the same incident. Give the desk a specific answer, name what would change it and leave an owner for every unresolved promise.

The cases are original exercises. Where a result comes from a real test or production account, the lesson distinguishes it from the invented situation. These are lesson designs. Their pacing and usefulness for practicing engineers still need learner testing.
