# API contracts

It's 11:59 on the last day of a free trial. You tap *Cancel renewal*. A green tick appears beside a reference number. There's enough money in your account for one July subscription. Can you spend it on a different one now?

## Write the message beside the tick

At 11:58 the account page showed *July renewal scheduled*. At 11:59 the app asked support to open a case. Support saved it, returned the reference and promised to follow up.

Billing keeps its own schedule. At noon it checks that schedule and records any charge still due. Once recorded, the charge is final. A support agent will first contact billing at 12:02.

**Choose what to print at 11:59.** Would you say *July renewal cancelled* or *Request received. We'll confirm what happened to July*? Write down the entry you expect on the July statement. Would you make the other purchase?

<details>
<summary>Interactive experience · Print a promise beside the tick</summary>

Open the account history at 11:59 with the July schedule and the support reference on separate lines. Pin the reader's wording beside the reference. Advance to noon and follow billing's read of the schedule onto the statement. At 12:02 let the agent open the case. Keep the chosen sentence in view against the statement.

Select the reference to trace back to the record that produced it. Let the reader change just the wording and replay the same minute. Use a fixed fictional history in the browser, with a reset to 11:58.

</details>

July is on the statement. The support reference proves there's a case for an agent to open. At noon billing still saw the instruction to charge you.

*Request received* is honest. It also leaves you unable to spend the money safely. That's a reason to change the operation behind the button.

An **API contract** tells a caller what it can count on when an operation returns a particular result. Here the app is the caller. Even if support opens a case every single time, the app still needs an answer from whoever controls the charge.

## Which renewal did you mean?

The team gives the app and support a direct line to billing. You can ask it to stop *the next unpaid renewal* or name a month. Assume July and August are scheduled and that each request affects just one month.

Billing processes one decision at a time for this account. Both the renewal program and the cancellation operation use the same record. Billing saves the result under a reference the caller chooses before sending. The caller can look it up later.

**Send each kind of request at 12:02, starting fresh each time.** Write down what happens to July and August. Which request answers the question you had at 11:59 without changing the other month?

Now put the July cancellation and the July charge together at noon. Try each order and write down the statement entry. **What can the app print if it looks up the reference before billing saves the result and finds nothing?** Let billing finish, lose the cancellation reply and look again. When would you make the other purchase?

<details>
<summary>Interactive experience · Put two decisions on the noon clock</summary>

Give July and August their own rows on a billing calendar. At 12:02 switch the request between *next unpaid* and *July*. Trace the selected month through billing to the result on the phone. Leave the other month's status visible.

Reset to just before noon. Queue the two July operations and let the reader choose which one billing processes first. Step through each write and the resulting statement. With *Lose reply* selected, cover the phone's result with *Checking July renewal*. Allow a lookup before billing saves the decision and another afterward. Each reads only the entry under the caller's reference. Keep billing's history visible alongside the phone.

Run this fictional ordering policy locally. A replay restores the original schedule and clears both the reference history and the phone.

</details>

At 12:02 the next unpaid renewal is **August**. You could get a genuine cancellation confirmation and still pay for July. Asking about July by name gets you *July already charged* and leaves August alone. You can decide separately whether to stop August or request a refund for July.

At noon the first decision matters. If billing records the cancellation first, the renewal program sees it and skips July. If the renewal program records the debit first, the cancellation returns *July already charged*. This policy gives priority to processing order. A business that promises to honor every tap received before noon must also account for timely requests still waiting to run.

Losing the reply changes what the app knows. An early lookup can come back empty in either order. Keep *Checking July renewal* on screen until a result arrives and arrange follow-up if it stays unclear. I'd spend the money only once the lookup says *July cancelled*.

I'd ask billing directly about a specific month when someone needs to spend the money now. That puts billing outages in the customer's way. For changes decided at a monthly review, I'd keep the support queue. It can take requests while billing is down, provided someone finishes each case and tells the customer.

## Audit two batches

The team wants **99 decisions within one second for every 100 requests**. Stop the clock when the app displays *July cancelled* or *July already charged*.

In one batch all 100 support references arrive in 80 milliseconds. Only 98 customers see a decision in the first second. In another, all 100 see a decision on time, but two customers told *July cancelled* get charged for July.

**Which batch misses the timing target? Which one breaks the promise beside the tick?**

The first misses by one decision. The second meets the timing target and breaks the contract twice. The team can budget for a slow answer. A cancellation that billing later ignores is wrong every time it happens.

---

*Sources.* The subscription, cutoff and targets are invented. [Bayou and Exchange](../../../../research/investigations/conflicts.md#a-decision-that-people-actually-faced) illustrate the difference between provisional and final decisions in scheduling. [Lost replies and later remedies](../../../../research/knowledge/commitment.md#after-the-reply-disappears) explain why a refund is a separate action.

[Software Architecture and Design](../README.md) · [Route map](../../month.md#week-1--choosing-boundaries-and-sharing-resources) · [Full sequence and short route · Module boundaries and coupling →](../module-boundaries/lesson.md)
