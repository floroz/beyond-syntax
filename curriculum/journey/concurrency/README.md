# Concurrency and Execution

The desk can explain what one request does. A second arrives while the first is waiting. Which answer can you still trust?

A **receipt** promises review. A **confirmation** grants exclusive use of a room from the start up to, but excluding, the end. In between, this fictional desk sometimes places a **temporary hold** to keep two clerks in one process from pursuing the same room. Restarting that process loses its holds. Nobody may treat one as a confirmation.

| If you need to… | Start here |
|---|---|
| Keep a handler responsive and find out which state it sees | 1. [Event loops, threads and processes](execution-models.md) |
| Prevent two successful claims on the same slot | 2. [Atomicity and locks](atomic-check-and-claim.md) |
| Decide whether waiting longer can help | 3. [Contention and deadlock](contention-and-deadlock.md) |
| Send data to a queue without losing its meaning or keeping an entire file alive | 4. [Borrowed memory and retention](borrowed-memory.md) |
| Let a caller leave while a read is still in flight | 5. [Cancellation and cleanup](cancellation-and-cleanup.md) |

## Where the local guarantee ends

A second process starts with its own empty list and its own locks. Both can now grant a temporary hold on R for 10:00–11:00. Even perfect coordination within each process leaves the other one free to act. Before either clerk confirms the booking, where will both writers have to make the same check?

[← Software Architecture and Design](../architecture/README.md) · [All six disciplines](../README.md) · [Data Systems →](../data/README.md)
