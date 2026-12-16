# Show what a support receipt proves

Build the explanation at `cancellation-timeline` in [API contracts](../../lesson.mdx). The reader knows what a caller is and that an API result carries a guarantee. They’ve just met the web app, support and billing. Let them see two records disagree before asking them to change a design.

## Scene and motion

Draw an identifiable customer web app, a support ticket and billing’s July schedule in the same scene. Give all three persistent labels. Make the July state as prominent as the response. Show the passage of time and one causal change at a time.

1. At 11:59 the customer selects **Cancel renewal**. Follow the request from the app to support. July is still scheduled.
2. Support saves case **S-41**. Show the receipt travelling back to the app. **Request received** now has a visible cause. Leave the schedule untouched.
3. At noon billing charges July because its own record still says the charge is due. Keep the receipt visible.
4. At 12:02 support asks billing to stop July. The charge is final. A refund would be a different operation.

The times, monthly renewal and processing rule are assumptions of this example. Support has no power to edit billing’s record. A careful reader must be able to tell which record changed even with the animation paused.

## Verify

- Entering the scene shows a legible system immediately. Playback needs no decision. Pause mid-transfer, step back and forward, finish and replay from the beginning. Keep controls steady as captions change.
- With reduced motion, reach each settled state by keyboard without waiting. Give the figure a name and describe each event and its effect in text. Use words alongside color.
- At 320 px, the three roles, the case number once saved and July’s state remain legible. Reflow the artwork to fit. Inspect the moment after the receipt and the final charge separately.
