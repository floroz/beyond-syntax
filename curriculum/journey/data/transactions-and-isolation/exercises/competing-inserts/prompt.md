# Decide the fate of a waiting insert

Create a local no-props `Exercise.tsx` next to this brief. Both schedulers have already checked an empty Friday. Run 81 has been inserted and its approval written privately. Now 92 attempts its insert. Show the difference between the snapshot that justified the attempt and the database rule that can still stop it.

Arrange the two physical submission tickets beside each other. Keep each bench, time, run and approval visible, including the unresolved insert and any blocked path. Vary only the protection and how 81 finishes. Let the reader commit or roll back 81 and then finish 92, with an explicit way to return to the wait. Keep a separate committed record, never showing a green light for a pending transaction. Move the state of the affected slip when a decision lands. Use ordinary keyboard buttons, equivalent text results, a compact 320 px layout, reduced motion and legible changes.

Assume PostgreSQL Repeatable Read, two different benches, no other attempts and no timeout. The bench rule alone lets both write privately and then both commit. With the immediate exclusion constraint on the meter, 92 waits, fails if 81 commits and can proceed if 81 rolls back. The scheduler rolls back a failed attempt. Each trial follows the same order. Switching the rule starts a fresh trial.
