# Software Architecture and Design

A function returns “success”. What can the caller do next? Decide what you can safely change without breaking the code that depends on you.

[Start with the introduction](introduction.mdx)

| Lesson | Question |
|---|---|
| 1. [API contracts](api-contracts/lesson.mdx) | Can an app promise you won’t be charged after you cancel? |
| 2. [Module boundaries and coupling](module-boundaries/lesson.mdx) | Which timecard rules should the form and spreadsheet importer share? |
| 3. [Library compatibility](library-compatibility/lesson.mdx) | How could a library upgrade make one click buy two gift cards? |
| 4. [Asynchronous handoffs](asynchronous-handoffs/lesson.mdx) | Can you say “Saved” before the email receipt goes out? |
| 5. [Process and service boundaries](service-boundaries/lesson.mdx) | Should a broken PDF renderer bring down the invoicing app? |

[Full sequence](../README.md) · [Concurrency and Execution →](../concurrency/README.md)
