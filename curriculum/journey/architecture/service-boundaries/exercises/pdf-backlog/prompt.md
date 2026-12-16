# Explore when the PDF queue empties

Build the `pdf-backlog` experiment in [Process and service boundaries](../../lesson.mdx). The reader has seen a crash contained by two processes. Keep those processes fixed. Now the renderer is paused because of a different bug and the web team alone has a release freeze. Test whether a compatible fix can ship without replacing the web server.

Start with a joint release, capacity of 30 PDFs per hour and the cursor at hour 24. Show the queue immediately. Let the reader release only the renderer, change capacity from 10 to 40 in steps of ten and inspect any whole hour from 0 through 48. Draw both policies on the same axes. Mark the 24-hour freeze, put a dot at the selected time and show the pending count in words. Label both paths with distinct line styles. Redraw the selected queue as a rate or release choice changes. Explain the release timing and the difference between production and arrivals.

Assume an empty initial queue, ten new invoices each hour and no installation delay. No PDF finishes before the renderer is repaired. An immediate repair can finish all new work at every offered capacity. A joint release starts work after hour 24, with 240 waiting. At 30 per hour, 220 remain one hour later and the list empties at hour 36. At 20 it clears at 48 and at 40 it clears at 32. At ten the waiting count remains 240 indefinitely even though PDFs are being produced. Never bank unused capacity. Do not equate time to clear the queue with one customer’s wait.

Verify native keyboard controls and direct, reversible changes without a submit step. Keep selected values, counts and explanation accessible with motion off. Inspect the chart and labels at 320 px and desktop. No score, network, persistence or required interaction.
