# Compare the reply with the July statement

Build the investigation at `cancellation-designs` in [API contracts](../../lesson.mdx). The reader has watched a support request arrive before noon and miss the billing cutoff. They know the app may instead ask billing to cancel a specific month. Let them discover when a stronger guarantee helps and what it costs during an outage.

## What changes

Start with **Support**, **11:59** and billing **Reachable**. Show the result before the first click. Let readers switch to **Direct billing**, change the tap to **12:02** and set the billing link to **Unavailable at tap**. On the direct path only, let them lose just the reply. Switching back to support from this case restores a reachable link because the app now talks to support. Each change starts a fresh July with the same customer and authorization.

Show the selected operation, `openCase(julyRenewalId)` or `cancelRenewal(julyRenewalId)`. Carry July’s request visibly along the selected path, stopping it halfway if the link is down. In the lost-reply case, let the request reach billing, then stop the returning reply. Under reduced motion keep the resulting break, times and records legible. Show where the request arrives or stops, the answer available to the app at that point and what ultimately appears on the July statement. Give the reply and the statement distinct labels and locations that stay put as the design changes. When the connection fails, make the difference between the app’s knowledge and the actual billing record explicit. Keep the result visible after movement stops. On narrow screens retain both outcomes side by side and put the follow-up lookup next to the results, above the explanation.

## Assumptions and acceptance cases

Billing’s internal noon job runs even if the app can’t reach billing. It charges July unless a cancellation is already recorded. The outage in these runs prevents delivery and ends three minutes after the tap. A timeout alone cannot prove that the request failed to arrive. A later status check resolves the uncertainty.

| Design | Tap and connection | What the app can say | July |
| --- | --- | --- | --- |
| Support | Either time, either connection | Request received, S-41 | Charged at noon. Support follows up at 12:02 or later. |
| Direct billing | 11:59, reachable | July cancelled | No charge |
| Direct billing | 12:02, reachable | July already charged | Charged at noon |
| Direct billing | Either time, unavailable | Checking July renewal | Charged at noon. The app learns this on recovery. |
| Direct billing | 11:59, reply lost | Checking July renewal | No charge. At 12:02 the same July ID confirms cancellation. |
| Direct billing | 12:02, reply lost | Checking July renewal | Charged at noon. The status check confirms this at 12:05. |

Verify all ten combinations and a return to the initial one. A late request leaves August alone. No scoring, required sequence or stored answers. Use labeled native controls with keyboard focus and selected state, a concise text outcome and a reduced-motion path to identical results. At 320 px, verify the controls and both outcomes without horizontal scrolling.
