# Software Architecture and Design

A function signature tells you which values cross a boundary. It can leave out the part that matters in a code review. If the call succeeds, what can the caller safely do next?

Start with one operation. Then consider a rule used in several places, a dependency maintained elsewhere, work that finishes later and a component that might need its own release.

| Lesson | Question |
|---|---|
| 1. [API contracts](api-contracts/lesson.mdx) | Which result does a successful response guarantee? |
| 2. [Module boundaries and coupling](module-boundaries/lesson.mdx) | Which changes should require callers to edit their code? |
| 3. [Library compatibility](library-compatibility/lesson.mdx) | How can an upgrade change behavior without changing a call site? |
| 4. [Asynchronous handoffs](asynchronous-handoffs/lesson.mdx) | What has to happen before you can reply and finish work later? |
| 5. [Process and service boundaries](service-boundaries/lesson.mdx) | What would a separate process or an independent release buy? |

[Full sequence](../README.md) · [Concurrency and Execution →](../concurrency/README.md)
