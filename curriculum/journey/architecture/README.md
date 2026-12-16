# Software Architecture and Design

A function returns “success”. What can the caller do next? Decide what you can safely change without breaking the code that depends on you.

[Start with the introduction](introduction.mdx)

| Lesson | Question |
|---|---|
| 1. [API contracts](api-contracts/lesson.mdx) | Can an app promise you won’t be charged after you cancel? |
| 2. [Module boundaries and coupling](module-boundaries/lesson.mdx) | Which changes should require callers to edit their code? |
| 3. [Library compatibility](library-compatibility/lesson.mdx) | How can an upgrade change behavior without changing a call site? |
| 4. [Asynchronous handoffs](asynchronous-handoffs/lesson.mdx) | What has to happen before you can reply and finish work later? |
| 5. [Process and service boundaries](service-boundaries/lesson.mdx) | What would a separate process or an independent release buy? |

[Full sequence](../README.md) · [Concurrency and Execution →](../concurrency/README.md)
