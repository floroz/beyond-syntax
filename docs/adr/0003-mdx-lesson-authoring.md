# Author lessons in MDX and exercises in React

**Accepted · 16 December 2026**

An essay may need a decision between two paragraphs or a timeline beside several steps of an explanation. Keep the prose, reading order and placement of exercises together in each lesson’s `lesson.mdx`. [MDX lets authors mix Markdown and JSX](https://mdxjs.com/docs/what-is-mdx/) and [compiles through Vite](https://mdxjs.com/docs/getting-started/#vite) into React components that fit the [existing application](0001-mvp-stack-hosting-and-analytics.md).

## Why MDX

We considered Markdown directives for a fixed set of exercises. In that design, a new layout would usually require extending the shared renderer. With MDX, a lesson can import a local component to keep a billing calendar visible alongside a sequence of decisions. If another essay needs the same pattern, we can extract a shared component then. The app still owns navigation, so rearranging an essay leaves lesson IDs and shared links intact.

## Consequences

The app supplies `Exercise` through the MDX `components` prop. An author places `<Exercise id="…" title="…" />` where the reader should act and describes the interaction in `exercises/<id>/prompt.md`. An author can ask an LLM to generate an ordinary React component on demand, review it and commit the adjacent `Exercise.tsx` with a default export. Editing the prose or brief leaves that implementation intact. Development, builds and the running app require no LLM.

MDX is executable code. Compile only trusted, reviewed repository files. Authors must follow JSX syntax and check custom layouts on small screens and with a keyboard. A plain Markdown preview can no longer show the complete lesson.
