# API contracts

You tap *Cancel renewal* on the last day of a free trial. A green tick appears. Can you close the app knowing you won't pay for July?

Here's what happened behind the button in this fictional subscription app.

| Time | Event |
|---|---|
| 11:58 | You open the account page. It says the July renewal is still scheduled. |
| 11:59 | Support software saves your request and returns a reference. The app shows the tick. |
| 12:00 | The billing program checks its own records. If renewal is still on, it commits the July charge. |
| 12:02 | A support agent opens the request. This is the first time anyone tells billing to turn renewal off. |

The charge becomes final as soon as billing records it. Support can turn off later renewals. A refund requires a separate decision.

**What will you find on your July statement? What could the app truthfully have printed beside the tick at 11:59?**

## Two kinds of success

July appears on the statement. The account page showed the schedule as it stood at 11:58. By noon, the only thing that had changed was the contents of the support queue.

“We've received your request. We'll let you know whether we stopped the July charge” would be accurate if support commits to following up. “Your July renewal is cancelled” gives you a reason to stop worrying about the charge. The app has no grounds for saying that yet.

An **API contract** tells a program what it can count on when it calls an operation and gets a particular result. The app called an operation that opens a support case. Even a perfectly reliable implementation of that operation leaves the app one fact short.

## Give the button a stronger answer

Suppose customers need to decide on the spot whether they can afford a different subscription. The team proposes asking billing directly to *stop the next renewal*. **If the request reaches billing at 12:02, which month will it stop?**

By then the next unpaid renewal could already be August. I'd give both the app and support a way to ask billing to stop a **specific renewal** so the answer still tells the customer what happened to July.

For this account, billing finishes one decision before starting another. It saves the outcome under a reference the caller picks before sending the request. Both the renewal program and the cancellation operation respect the same record.

- If cancellation goes first, billing marks July cancelled before replying. At noon the renewal program skips July.
- If renewal goes first, billing returns *July already charged*. The app can offer to stop the August renewal and explain how to request a refund.

If both arrive at noon, whichever one billing processes first wins. A timestamp on the button tap doesn't decide it under this policy. If the business promises to honor every tap received before noon, billing must also account for timely requests still waiting to be processed.

What should the app say if billing stops answering? A cancellation could have succeeded just before the connection broke. Look up the reference. An empty result can mean billing is still working. Show *Checking July renewal* and arrange follow-up if the outcome stays unclear.

That uncertainty is the cost of depending on billing for an immediate answer. For a plan where changes take effect after a monthly review and customers can wait, I'd keep the support queue. It can still take requests during a billing outage. Someone has to finish each case and tell the customer the result.

## Did the faster app help?

The team sets a target of **99 decisions within one second for every 100 requests**. The timer stops when the app displays *July cancelled* or *July already charged*. In one batch all 100 support references come back in 80 milliseconds. Only 98 customers get a definite answer in the first second.

Would you mark the release a success? Try a second batch where all 100 decisions arrive on time, but two people who were told *July cancelled* get charged for July.

The first batch misses the target by one decision. The second meets it and breaks the contract twice. The team can budget for a slow answer. A cancellation that billing later ignores is wrong every time it happens.

---

*Sources.* The subscription, cutoff and targets are invented. [Bayou and Exchange](../../../research/investigations/conflicts.md#a-decision-that-people-actually-faced) illustrate the difference between provisional and final decisions in scheduling. [Lost replies and later remedies](../../../research/knowledge/commitment.md#after-the-reply-disappears) explain why a refund is a separate action.

[Software Architecture and Design](README.md) · [Route map](../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Full sequence and short route · Module boundaries and coupling →](module-boundaries.md)
