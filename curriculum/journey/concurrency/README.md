# Concurrency and Execution

Read a function from top to bottom and you can see what one call does. To see what two calls can do, put a finger on a line where execution could pause. Who can run during that pause? Which values can they see or change?

The first three lessons deal with taking turns. The last two follow a piece of memory past the point where its original user seems finished.

| Lesson | Question |
|---|---|
| 1. [Event loops, threads and processes](execution-models/lesson.mdx) | Where can a second task run, and which state will it see? |
| 2. [Atomicity and locks](atomic-check-and-claim/lesson.mdx) | Which steps must appear indivisible to a competitor? |
| 3. [Contention and deadlock](contention-and-deadlock/lesson.mdx) | Can any of the waiting operations make progress? |
| 4. [Borrowed memory and retention](borrowed-memory/lesson.mdx) | How long will a value stay valid, and what will it keep alive? |
| 5. [Cancellation and cleanup](cancellation-and-cleanup/lesson.mdx) | When can a resource be reused after a timeout? |

[← Software Architecture and Design](../architecture/README.md) · [Full sequence](../README.md) · [Data Systems →](../data/README.md)
