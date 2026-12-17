# Reviewing the lesson previews

The [journey](../journey/README.md) has six introductions, 41 lessons and one standalone closing incident. The revised pages include 44 illustrations and 46 exercises. These counts exclude the archived editions.

Independent AI reviewers took the roles of a learner and an instructor. They read the manuscripts and tried the rendered pages in separate rounds. Each report records what changed, which checks ran and what remains uncertain. No practicing engineers participated as learners. We still need to see how quickly readers can follow a case and whether they can apply it when a constraint changes.

## Compare the editions

[Run the prototype](../../PROTOTYPE.md#running-locally) and open `/preview`. Choose a lesson directly. In **Revised**, predict the outcome before using the controls. Try changing one condition, then explain whether you would change your decision and why. Switch to **Original** on the same page to compare the explanation. Some original pages retain exercise placeholders.

## Questions for practicing engineers

Use the **Human check** prompts in each report. On a phone, watch whether readers find the result of a choice without help. Try a second reading with the exercise skipped.

| Report | Lessons | Ask the reader |
| --- | ---: | --- |
| [Software Architecture and Design](architecture.md) | 5 | An email is still pending after an outage. What would make it safe to send again? |
| [Concurrency and Execution](concurrency.md) | 5 | A read finishes after you press Stop. When can you give the buffer back? |
| [Data Systems](data.md) | 6 | A cache refuses to store an old price. Who could still see it? |
| [Performance and Scalability](performance.md) | 6 | How can the script report a p99 of 2 ms when the first reply took 82 ms? |
| [Distributed Systems](distributed.md) | 8 | A replica quickly returns Leeds. What does the editor actually see? |
| [Reliability and Production Engineering](reliability.md) | 11 | At cutover, the old voucher job still has a connection. What evidence would let you reopen? |
| [Closing incident](reopening.md) | Standalone | You reserved 20 bundles and lost the reply. What would make another 70 safe? |
