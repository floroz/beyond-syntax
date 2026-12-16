# Module boundaries · Who needs to know about the cleaners?

The desk and self-service site both book rooms. Each passes the requested visit to the same store. Only the desk prints a label on a paper slip. For now, the service handles one booking at a time. We're looking only at the conflict check before the service saves a visit.

Two changes arrive on Monday.

1. The cleaners need fifteen minutes after **every** visit, including visits already on the schedule. The customer should still see the original start and end.
2. The desk wants its printed label changed from “Booked” to “Reserved”. The self-service response must stay exactly as it is.

## Predict the edits

A **module** groups code behind an interface that callers use. Both designs below put a function in front of the store. What does each caller still have to know?

| Design | What the module returns | What a caller does |
|---|---|---|
| A | A list of existing visits | Compares the proposed visit with each one |
| B | A yes or no after checking the proposed visit | Uses the decision |

Each caller formats its own result. Choose a design. For each Monday change, list the production functions you expect to edit and the tests you'd rerun. Then try this reviewer's objection. “The desk already calls the shared module. How could it possibly miss the cleanup change?”

## Put a visit on either side

Room R is booked from 10:00 to 11:00. Suppose the desk developer adds cleanup and the self-service developer is away. In A the site's old check still allows an 11:00 start. The desk rejects the same request against the same starting schedule. Both callers got exactly the same list.

In B both paths get the new decision when the module changes. Each visit occupies the room from its start through the visit and the cleanup, releasing it exactly fifteen minutes after the visit ends. Compare those extended intervals. Keep the booked visit itself unchanged or an 11:00 departure could turn into an 11:15 departure with another fifteen minutes added next time.

| Try each visit separately | Before | With cleanup | Why |
|---|---|---|---|
| 10:45–11:15 | Conflict | Conflict | The visits themselves overlap. |
| 11:00–11:30 | Fits | Conflict | The cleaners just arrived. |
| 11:14–11:44 | Fits | Conflict | One minute remains. |
| 11:15–11:45 | Fits | Fits | The room is ready. |
| 09:15–09:45 | Fits | Fits | Cleanup ends exactly at 10:00. |
| 09:16–09:46 | Fits | Conflict | The earlier visit needs the room until 10:01. |

The last row catches a tempting shortcut. Extending only visits already in the store misses cleanup owed by a proposed visit that comes first.

**Can the change go live on Monday?** Suppose another room already has confirmed visits at 10:00–11:00 and 11:00–12:00. Neither check creates the missing fifteen minutes. Find these pairs before rollout. Arrange an agreed move. If that fails, tell the venue it cannot meet both requirements as written. Quietly shortening a confirmed visit breaks the promise.

**Coupling** shows up when changing one decision forces other code to change with it. A needs edits to two conflict checks. B needs one. In a local test both designs used the same six examples for both routes. Three expected answers changed. Updating only the desk in A left exactly three wrong approvals on the site. Updating B's shared check fixed both routes. Run both even with a shared rule to catch a bypass. Check that the printed visit still ends at 11:00. For the label change, edit the desk formatter and its expected text alone. Run the self-service response test unchanged.

## Would you always hide the rule?

The desk starts arranging visits to private homes. Hosts set the time they need between guests. Does that justify bringing back A?

If the desk only previews gaps for a host to choose from, A can serve that purpose. The final booking still needs an authoritative check. If each host supplies a number, pass that fact to the common rule from a trusted schedule. If independent venues own genuinely different allocation policies, give each venue a policy selected by the reservation module. Keeping one universal rule now costs repeated exceptions. Either way, switching from the desk to self-service must never let a customer choose the weaker check for the same room.

*Evidence.* The venue is fictional. Tests of the [paired edits](../../../research/extensions/architecture.md#module-boundaries) compare where the rule lives. [Shared validation](../../../research/investigations/dependencies.md#where-sharing-stops) shows how real callers can share a finding and still act differently.

[Software Architecture and Design](README.md) · [Full sequence · a library upgrade changes which handler runs →](library-compatibility.md) · [Month · day 2](../month.md#week-1--what-did-the-caller-get) · [Day 3 →](../concurrency/execution-models.md)
