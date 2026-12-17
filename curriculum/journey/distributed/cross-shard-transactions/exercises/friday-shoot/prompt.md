# Which operations belong inside the transaction?

The reader has followed two independent failure modes in [Cross-shard transactions](../../lesson.mdx). Keep the existing Friday requests fixed. Compare separate commits, one serializable transaction covering just the writes and one including the overlap query too. Start with the check outside and the two crews racing.

- In the race both crews see an empty diary. Cedar commits first. Distinct booking IDs allow both Dock claims to commit unless the serializable transaction protects the read. In that case model an abort and retry. The new check sees Cedar so Dock saves neither. This is one possible execution.
- With a broken link Dock acts alone and the stage write never runs. Show settled recovery after a definite abort of any open transaction. Only the separate actor commit survives.

Keep Actor 7’s Friday diary on Cedar’s shard. Show the competing booking only in the race. Draw Dock’s request dashed when unbooked. Stripe 17:20–17:30 only when both crews actually have the actor. Pair the diary with a live text record of the two claims and the cause. Use labelled keyboard button groups, keep selections independent and verify all six results at 320 px with reduced motion.
