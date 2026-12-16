# Let a delayed original arrive after the retry

Build the `late-original` experiment in [Asynchronous handoffs](../../lesson.mdx). The reader knows why a timeout leaves the first send uncertain. Offer a clearly labeled optional example after the main decision about when the user can leave. Introduce a fictional provider with two independent rules inside the expansion. Show how a fixed request expiry handles a late copy even after the provider forgets an acceptance.

Use hours after the saved first attempt. The original, sent at hour 0, is delayed. For this run a retry of the identical message and ID M7 reaches the provider at hour 6 and is accepted immediately as #81. This is a chosen example time, not advice about scheduling retries. Both clocks agree and acceptance decisions take no time. The provider remembers this acceptance until hour 30. The optional fixed expiry on both requests is hour 24.

Show the two windows to scale, aligned with a draggable arrival marker. Label elapsed hours, which request arrived when, and the provider’s answer. Give the reader an arrival slider from hours 7 through 36, keeping the retry first. Start at hour 31 with expiry off and show two accepted envelopes, #81 and #82. With expiry on, only #81 remains. Never imply inbox delivery. Explain the decision in words and show the result without requiring animation. Keep the successful retry visible when the original arrives.

- Through hour 23, either setting returns #81 again, one accepted copy.
- From hour 24 through 29, return #81 with expiry off. With expiry on reject the original, even though M7 remains in memory.
- From hour 30 on, accept a duplicate as #82 with expiry off. With expiry on reject the original even though the provider forgot M7.

Check hour 24 and hour 30 exactly. Confirm the keyboard disclosure announces its state, the expiry toggle shows its pressed state on opening, the slider works with arrow keys, the outcome is announced, motion can be disabled, and the labels remain distinct at 320 px. Changing settings reruns the same example, with no accumulated state or score.

Rejection of a delayed original never revokes the earlier acceptance. Keep #81 in the explanation and the log.
