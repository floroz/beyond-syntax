# Paging · Would waking someone help?

A **page** interrupts someone who can act now. A ticket leaves work for later. At a small venue a single late confirmation can make a whole minute look disastrous. At night a broken service might go minutes without a request.

You can switch the desk to a tested spare worker pool. A page at the end of minute 1 lets you finish the switch before minute 3. A page after minute 2 first helps minute 4. In this drill switching stops all subsequent misses caused by the stall. Allow at most one page per shift. The switch is safe only while both pools consult the same booking authority.

## Spend one interruption

Read each row as a separate shift. The clerk has independently counted decisions missing their deadlines, whether or not a worker logged an error. The rows show what would happen without intervention. At each minute you can see only the past and present.

| Shift | Minute 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| A busy but healthy opening | 0 | 0 | 0 | 0 | 0 | 0 |
| A brief stall | 2 | 0 | 0 | 0 | 0 | 0 |
| A continuing failure | 1 | 1 | 1 | 1 | 1 | 1 |
| A quiet desk with a stuck worker | 1 | 0 | 1 | 0 | 1 | 0 |

The only reports of all workers being busy come in minute 1 of the first and third shifts. Choose a rule. Page on that saturation signal, on the first miss, or after misses in two consecutive minutes. Count preventable misses and interruptions that save nobody. Assume the aim here is saving future decisions. Someone must still follow up on the missed ones.

## Replay the shifts

- **Saturation** sends two pages. It rescues minutes 3–6 of the continuing failure and interrupts someone for a healthy opening. The quiet failure never fills the pool.
- **First miss** sends three pages. It saves the same four decisions plus two at the quiet desk. The brief stall is over before help arrives.
- **Two consecutive bad minutes** sends one page. It saves three decisions during the continuing failure. The gaps at the quiet desk suppress every page.

Compared with waiting for consecutive bad minutes, I'd take the first-miss rule if the extra two pages are worth three saved decisions. Would two misses within five minutes cut interruptions? It still pages on the brief stall, after minute 2 of the continuing failure and after minute 3 at the quiet desk. That's **three pages for four saves**. Paging on the first miss saves six for the same price.

## Put someone on the other end

A useful page says which decisions are late, when they began and what can still be done. Have the responder verify the spare pool, divert a bounded share, then check timely decisions at the desk and available capacity before sending more. Stop if both pools strain the same database. Give the clerk a next update and assign follow-up for the callers already missed.

If there are no submissions, the success fraction has no denominator. Check that the independent recorder itself is reporting. A scheduled test through the decision path can reveal a broken route before opening. Keep test bookings isolated and counted separately. A failure confined to one real venue may still escape that check.

## Change the evidence

In a [second replay with six different shifts](../../../research/extensions/reliability.md#paging-policy), the operator needs two full minutes after notification. The first-miss rule saves 20 deadlines and two misses in five minutes save 19. The latter avoids one needless interruption. A fast burst can end before any response. If the same short burst recurs daily, use a ticket to change capacity or automatic containment before tomorrow's opening.

*Evidence.* Both replays use invented traffic and assumed response times. A [real capacity incident](../../../research/investigations/capacity.md#a-decision-with-incomplete-information) also illustrates why a failing service can impair the usual alert route. Test that a page actually arrives.

[Reliability](README.md) · [Next, follow one stale answer →](diagnosis.md)
