# Performance and Scalability review

## Manuscripts

Two independent pairs of model simulations read the introduction and all six lessons with the editorial notes and media removed. Each pair included a practicing engineer new to the subject and a performance instructor. No human learners participated.

### First reading · `0770caf`

The learner could route the fourth click but had to guess why the same server got the next eight. The instructor pointed out that a planner with exact job durations and exclusive access could use timers instead of checking for vacancies. Both could reproduce the tournament and forecast results.

In `6f1111c` the gallery follows the fifth click and the one that changes sides when the other server starts the contact sheet. The planner explains what a vacancy check buys when durations vary. The fleet counts nineteen gaps between twenty write starts. The restore example specifies the last month that still passes.

### Second reading · `6f1111c` and recheck of `db93087`

The learner tried releasing the summary’s connection at second 1. The jobs still overlap, yet a third worker alone meets the deadline. The instructor flagged that the benchmark loop limits starts while throughput counts finishes. The instructor also found a feasible three-job schedule that ordering by earliest deadline would miss.

The revision traces those cases, states the connection limits during the burst and breaks the gallery’s tie at second 12. Both readers rechecked all seven texts and reported no remaining material issue. The ticket queue and fleet timing examples use elapsed time directly. The other five pieces show the code behind their decisions.

### Verification

The seven archives in `5a59b31` match `b0d4c82` byte for byte. Independent schedule replays checked the ranking, pool, admission, fleet and gallery results. Compound growth calculations used unrounded inputs. Node ran all six TypeScript excerpts with controlled inputs, including a failed chart save that released its connection. These are invented workloads. Production timings and prices remain unverified.

The project check passed all 62 tests. All 22 targeted production Chrome tests passed, including the fourteen archived investigations, live tournament playback, keyboard navigation, 320 px code layout and both editions’ return to the learning map.

**Human check.** Give an engineer a new request schedule with the same average rate and ask which deadlines still hold. Then ask what evidence would justify buying more machines. Listen for a distinction between the time a job reaches the system and the time a worker actually starts it.
