# Asynchronous handoffs · Can we confirm before sending the email?

A customer has a confirmed room. The desk promises an email copy of the booking. That copy carries the details of an existing reservation. A receipt for a request awaiting review would say something quite different.

The desk may confirm as soon as the room is reserved, provided someone will get the mail provider to accept the copy or flag the unresolved case for staff. Restarting the application must never make that duty disappear.

## Pick the moment to reply

In both designs one database transaction saves the booking and a pending mail record together. Either both survive a restart or neither does. The record includes a stable mail identifier, recipient and message. The caller already has a separate request reference for checking the booking if the reply goes missing. A successful provider reply means the provider has taken responsibility for the message. It doesn't tell you whether the message has reached the inbox.

- **Synchronous call.** The handler calls the provider, records acceptance and then replies. A recovery task can pick up unfinished records after a crash.
- **Asynchronous handoff.** The handler replies after the transaction. A worker picks up the record, calls the provider and records acceptance. The worker can run inside the same program.

Saving the pair takes 10 milliseconds. The provider takes another 100. Assume immediate pickup and ignore the time to record acceptance and return a reply. Pick a design for a desk that wants an answer within 50 ms. Then predict how many messages the provider has accepted and how many records the desk still needs to resolve if the app dies just after the second acceptance.

## Follow two customers through the crash

| Time | What happens | Direct call | Deferred work |
|---|---|---|---|
| 0 ms | A requests a booking | Handler starts | Handler starts |
| 10 ms | Booking A and mail A are saved | Waiting for mail | A receives confirmation |
| 110 ms | Provider accepts A and the app records it | A receives confirmation | Worker finishes A |
| 200 ms | B requests a different booking | Handler starts | Handler starts |
| 210 ms | Booking B and mail B are saved | Waiting for mail | B receives confirmation |
| 310 ms | Provider accepts B. App dies before recording it | B has no reply | B already has a reply |

Both bookings survived. The provider accepted two messages. The desk can prove acceptance for only one. **One pending record remains, even though no message still needs its first acceptance.** Telling B that the direct call failed to book a room would invite a needless second booking.

At 500 ms the app restarts. In this example the provider remembers each mail identifier for 24 hours and returns the previous acceptance for a repeat with identical content. At 600 ms the recovery attempt clears B's record. There are still two acceptances. B can look up the original booking by the request reference. Without that provider guarantee, repeating the send could produce a second copy. Move the crash to just before sending B. Now the desk still finds one pending record, but the provider has accepted only A. Skipping recovery loses B’s email. If the key has expired and duplicates matter, flag the case for investigation before repeating it.

I'd defer the mail to meet the 50 ms target under these assumptions. A's reply takes 10 ms instead of 110. A still waits just as long for the provider. Add a 400 ms pickup delay and the reply still takes 10 ms while acceptance moves to 510 ms. Someone must now watch the age of pending work and handle cases the worker cannot resolve. Putting an item only in the worker's memory would lose it if the program stopped just after confirmation.

## Change the words on the confirmation

The desk now wants to print “Our mail provider has accepted your copy” on every successful reply. Can the worker stay?

Yes, if the handler waits for evidence of acceptance. The worker can still own delivery, but the reply now depends on its progress. A direct call may be simpler. Neither option meets 50 ms with these timings. If acceptance is uncertain, report the room and mail states separately. Even an acceptance gives no evidence that the customer read the message.

*Evidence.* The [schedule](../../../research/extensions/architecture.md#direct-or-deferred-mail) uses invented times and a documented 24-hour retry window. In [20 local restarts](../../../research/extensions/architecture.md#restart-check), only deferred callers got B’s reply before exit. The simulated provider remembered keys forever. No real mail was sent. The [mail investigation](../../../research/investigations/uncertain.md#who-may-discard-the-last-copy) documents a real ambiguity around acceptance. Ordinary email transport supplies no such repeat protection here.

[Software Architecture and Design](README.md) · [Next, should the mailer run separately? →](service-boundaries.md)
