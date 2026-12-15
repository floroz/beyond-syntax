# Did they mean it, and can we try again?

An order looks the same in a database whether the buyer deliberately chose it, mistook a preview for a purchase or tried again because nothing seemed to happen. A second identical order might be a duplicate. It could also be exactly what the buyer wanted. A system that merges by amount and customer silently decides that question for them.

Three decisions meet here. What did the person mean? Which operation did the service agree to carry out? What effect, if any, can still happen? A fact that settles one can leave the others wide open.

## A value can be valid and unwanted

In [accessibility testing of a country selector](../investigations/commitment.md#hold-the-country-fixed-and-follow-what-is-submitted), one person dictated France, saw it appear, then saw the field clear on continuing. Another saw spoken commands inserted as text. The record lacks the actual submissions.

A later published implementation shows why the missing evidence matters. Under the documented example settings, the visible text and the selected option that supplies the form value can change at different times. With Italy previously selected, submitting before the change is processed can send Italy. After confirmation it can send France. Both codes are valid. This is a deduction from later code, with no attribution to those testers. To separate an input problem from a mapping problem, follow the intended country through the highlighted suggestion, selected option, submitted value, accepted record and subsequent correction. Keep the intended answer fixed while varying input method and suggestion order.

For purchases, separate inspection from commitment. A long press can intercept a stray touch while still letting someone perform the wrong familiar action quite deliberately. It can also block someone who cannot sustain the input. A buyer who understands the terms can still lack authority over the card. The [FTC complaint, Epic announcements and subsequent order](../investigations/commitment.md#what-could-have-been-known) concern different dates and carry different evidentiary weight. The order requires specified authorization in that case. It supplies no universal gesture.

## When fewer reversals mean more harm

The complaint cites a roughly 35% relative fall in net undo rate among eligible purchases. Repurchase matters to that measure. Dates of exposure, a baseline and a causal comparison are missing. In the [illustrative arithmetic](../investigations/commitment.md#how-a-better-cancellation-number-could-mean-a-worse-result), hold 10,000 eligible purchases fixed and set aside repurchases and regret.

| Possible account | Unintended debits | Undone | Left uncorrected by undo |
|---|---:|---:|---:|
| Before | 500 | 400 | 100 |
| Better prevention | 325 | 260 | 65 |
| Greater difficulty reversing | 500 | 260 | 240 |

Both later rows move from 4% to 2.6%. A hold to cancel cannot prevent the original debit. A hold to buy could. The historical records don't establish which changes buyers experienced together.

Compare a clear single purchase action with an additional confirmation, keeping recovery identical. Start with assigned opportunities, including preview, refusal and willing buyers unable to complete. Follow pending attempts **through settlement**. An early count can reward delay. Separately introduce identical simulated mistakes and measure whether people can find and complete reversal after leaving. Include payers who only discover a debit later. Intercepting more mistakes can change which mistakes remain, making recovery look better or worse even if it hasn't changed. [Review of the comparison](../review/consumer.md#commitment--retain-separation-revise-the-comparison).

For ordinary personal mail archiving, immediate action and a findable way back can spare repeated confirmation. Change archiving to dismissal of a shared urgent obligation and restoring a label tomorrow may do too little. The cost of the delay belongs to the person relying on the action.

## After the reply disappears

Assume the buyer knowingly authorized one €40 purchase. The connection failed. Three histories fit the same local record.

| At the processor | What can go wrong next? |
|---|---|
| It never arrived | Repeating it can create the **first** charge after the buyer has withdrawn. |
| It succeeded and the reply vanished | A fresh collection can charge twice. |
| It is still in flight | Even a perfectly current empty list of completed charges can be followed by success. |

This [constructed payment](../investigations/uncertain.md#follow-one-purchase-across-a-restart) explains a subtle limit of idempotency, the promise that repeating the same operation won't multiply its effect. That promise needs a scope and lifetime. It says nothing about whether initiating the effect **now** is still wanted.

Record the purchase identity, immutable request details, provider scope, operation key and first possible send time before dispatch. Preserve them across restarts. Two wanted purchases need different identities. For a brief failure, an unchanged request, continuing intent and intact provider protection can justify a bounded retry. In the cited Stripe v1 case, a saved failure can replay while side effects remain possible. Repeating that reply adds little. Once a key is eligible for removal after 24 hours, local retention cannot guarantee recognition. Other APIs can return current status or resume work. Check [the actual alternatives](../investigations/uncertain.md#put-the-strongest-alternatives-under-the-same-obligation).

When abandonment during recovery is likely, creating an unconfirmed object and recording its ID before confirmation can buy a lookup target. It costs a trip and requires control of every confirmation path. Order withdrawal and authorization for each dispatch, including retries, on the same durable purchase record. If withdrawal wins, authorize no new attempt. Pause a worker after its earlier check to see why [checking and sending separately](authority.md#what-if-the-old-owner-acts-first) is unsafe. Already authorized work might still settle. Preventing every later debit requires the processor's cooperation. A refund, if owed, is another fallible operation. Keep an owner and review time for uncertain cases.

[Review of the payment histories](../review/effects.md#uncertain-effects) also rules out a tempting diagnosis. Losing a local receipt alone cannot defeat both a paid-status check and a still-recognized provider key. A seller's report of apparent duplication and later, separate Square disruptions do not identify the seller's execution.

## When can the sender forget?

In [ordinary SMTP delivery](../investigations/uncertain.md#who-may-discard-the-last-copy), a positive completion reply after the final data terminator transfers responsibility for the accepted recipient. The sender can retire that queued copy. Nobody has proved a person read the mail. If the reply is lost, both parties can hold responsibility and duplicates remain possible.

For a payment notification, a receiver that records only “seen” and crashes before scheduling work can suppress the one retry it needed. Record a recoverable obligation with the identity before acknowledging. If periodic reconciliation can reconstruct everything owed, the notification can instead be a disposable prompt. That cheaper arrangement breaks when [an intermediate transition matters](return.md#which-debts-survive-a-correct-restore). A reliable handoff depends on what the receiver could reconstruct tomorrow.

[Knowledge base](README.md) · [Commitment](../investigations/commitment.md) · [Uncertain effects](../investigations/uncertain.md) · [Measuring missing cases](evidence.md)
