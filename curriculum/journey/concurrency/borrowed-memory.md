# Borrowed memory · Why do two badges have the same room?

Two confirmed bookings need badges. The exporter reads a booking number and a four-byte room label from each row. It puts a small record on a queue for the printer. The number is an independent integer. The label is a **view** that tells the printer where to find four bytes in the exporter's scratch space.

A fast printer has always got this right. Today the printer starts only after the exporter has read both rows. One thread runs everything. The exporter keeps its scratch space alive until printing ends.

| Booking | Label supplied by the database |
|---|---|
| 71 | EAST |
| 72 | WEST |

## What should cross the queue?

The driver writes each label into the same four positions. Draw the contents of the queue after the second write. Would it help to allocate a fresh queue record for each booking? To make the view read-only? Choose a change that lets the exporter run ahead while the printer is offline.

## Follow the addresses

The first record holds 71 and a reference to positions 0 through 3. The second holds 72 and a reference to the same positions. By print time the badges read **71/WEST and 72/WEST**. The two outer records are already distinct. A read-only view still allows the driver to change its own storage.

A **borrow** gives someone use of storage for a limited time. Here the exporter can rely on the current label only until the driver reuses it. For each badge, copy the four bytes into storage owned by the queued job **before advancing**. The printer can now read 71/EAST and 72/WEST in either order. The exporter pays for copying and keeping those bytes for every waiting job.

If the desk only needs a count of East bookings, compare the label immediately and keep an integer. A printer that consumes the entire label synchronously can also borrow it, at the price of stopping the export whenever printing stalls. Check where the printer actually finishes reading. A method that merely queues the view passes the problem along.

Test by forcing storage reuse and delaying every consumer. Compare both number–label pairs after draining. A count of two and a test of booking 72 both pass with the bug intact.

## The labels are correct now. Why did memory grow?

A different exporter keeps views into immutable input files loaded into memory. Each of 50 labels is the last reference into a **different** 2 MiB array. How much array storage could copying the labels release? What if the audit job still needs all 50 arrays?

The views keep 50 × 2 = 100 MiB of arrays reachable for 50 × 4 = 200 bytes of labels. Independent copies would allow those arrays to be collected once the views go away. The process may still keep the freed memory for later use. With the audit job still holding every array, copying frees none of them and costs another 200 bytes of label storage plus overhead.

*Evidence.* These badges and sizes are invented. [Cursor contracts](../../../research/investigations/lifetime.md#a-cursor-makes-the-loan-explicit) give a real example of a loan with an explicit end. [Array retention](../../../research/investigations/lifetime.md#correct-values-can-retain-too-much) explains the separate cost of a long-lived view.

[Concurrency and Execution](README.md) · [Next, the importer times out →](cancellation-and-cleanup.md)
