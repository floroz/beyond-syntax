# Compare the reply with the July statement

Build the investigation at `cancellation-designs` in [API contracts](../../lesson.mdx). The reader has watched a support request arrive before noon and miss the billing cutoff. They know the app may instead ask billing to cancel a specific month. Let them discover when a stronger guarantee helps and what it costs during an outage.

## What changes

Start with **Support**, **11:59** and billing **Reachable**. Show the result before the first click. Let readers switch to **Direct billing**, change the tap to **12:02** and make the connection to billing **Unavailable** at the tap, independently and in any order. Each change starts a fresh July with the same customer and authorization.

Trace the selected path. Show where the request arrives or stops, the answer available to the app at that point and what ultimately appears on the July statement. Give the reply and the statement distinct labels and locations that stay put as the design changes. When the connection fails, make the difference between the app’s knowledge and the actual billing record explicit. Keep the result visible after movement stops.

## Assumptions and acceptance cases

Billing’s internal noon job runs even if the app can’t reach billing. It charges July unless a cancellation is already recorded. The outage in these runs prevents delivery and ends three minutes after the tap. A timeout alone cannot prove that the request failed to arrive. A later status check resolves the uncertainty.

| Design | Tap and connection | What the app can say | July |
| --- | --- | --- | --- |
| Support | Either time, either connection | Request received, S-41 | Charged at noon. Support follows up at 12:02 or later. |
| Direct billing | 11:59, reachable | July cancelled | No charge |
| Direct billing | 12:02, reachable | July already charged | Charged at noon |
| Direct billing | Either time, unavailable | Checking July renewal | Charged at noon. The app learns this on recovery. |

Verify all eight combinations and a return to the initial one. A late request leaves August alone. No scoring, required sequence or stored answers. Use labeled native controls with keyboard focus and selected state, a concise text outcome and a reduced-motion path to identical results. At 320 px, verify the controls and both outcomes without horizontal scrolling.
