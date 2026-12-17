# Writing an engineering lesson

Use [API contracts](journey/architecture/api-contracts/lesson.mdx) and [Module boundaries and coupling](journey/architecture/module-boundaries/lesson.mdx) as worked examples. Before drafting, identify the engineering decision, the observation that explains it and one changed constraint that would make you reconsider. Check the evidence behind each claim. Keep invented assumptions distinct from observed behavior and retain source links in `<Editorial>`.

## Give the reader a reason to care

1. **Start with the engineer’s decision.** Name the subject and show where it affects the reader’s work. A call to `cancelSubscription` matters because the next line might promise the customer they won’t be charged. Define the concept in the language of that decision.
2. **Show one case before asking for a choice.** Introduce each actor, who controls the outcome and just enough detail to follow the example. Place the explanation next to the first diagram. Save extra edge cases for when they change the decision.
3. **Let the reader change something consequential.** Invite one concrete comparison. Show what happened, explain why in prose, recommend an approach under stated assumptions and name its cost. Give the worked answer even if the reader skips every control.
4. **Return to practice.** Leave a question the reader can use on unfamiliar code. Read the headings alone. They should name the principles. Read the lesson without its neighbors. It should need no prior lesson, puzzle solving or unexplained notation.

## Give the reasoning room

Use the [API contracts lesson](journey/architecture/api-contracts/lesson.mdx) as the editorial benchmark. Open with someone facing a concrete consequence. Give the reader enough context to wonder how it happened before naming the mechanism. In the worked explanation, follow one decision from the information available at the time through to the result. A reader who skips the exercise should be able to explain each link.

Let the decision set the length of the explanation. Before recommending a change, show what could go wrong with the original design and why the change prevents it. In API contracts, let the same instruction mean July before noon and August after noon. Once the reader can see how the wrong payment gets cancelled, a stable renewal ID has a purpose.

Use the people and systems in the example as the subjects of the explanation. Address the reader directly when inviting a prediction, an experiment or a code review. Ground recommendations in the situation rather than an author’s preference. Name the condition that favors an approach, the cost the team accepts and the change that would make another approach worthwhile.

Read the passage aloud. If two short sentences leave the reader to supply a missing “because,” explain the connection. Keep a short sentence when it helps an important point land. Cut repetition before cutting reasoning.

## Check what travels beyond the example

Take away the company, the clock and the numbers. What could the reader now do in a code review or an incident? Give them the language to explain the mechanism, a reason to choose one approach and a case where another approach earns its keep. Work through the changed case. It can be a short paragraph, a second run of the experiment or a code change. Use whichever makes the difference easiest to see.

For example, spotting that a 17-minute break violates a 20-minute minimum only checks whether the reader followed the story. Ask which files need to change when a supervisor can enter shifts in either order. Sharing the minimum leaves a comparison in both callers. Sharing the decision lets both benefit from one fix. Then ask what happens when only the form needs to collect a reason. Moving that response into the shared check would couple an unattended importer to a screen.

Review the lesson twice. A reader who skips the controls should be able to explain why an outcome follows. A reader who uses them should be able to test a prediction. Give an independent reviewer a related situation that the lesson leaves unsolved and ask what they'd change, which evidence they'd seek and what would make them reconsider. Record any missing reasoning before adding more detail.

## Make the code traceable

When the order of operations explains a failure, show the smallest sequence that can produce it. Label the actors, point out where control changes hands and trace the values that survive the handoff. In the [noon billing race](journey/architecture/api-contracts/lesson.mdx#ask-the-system-that-controls-the-outcome), the job keeps a local copy of `due` even after the schedule changes. The example earns its place because the reader can identify the exact line that uses stale information. A timeline, calculation or pair of conflicting records can do the same work when code would obscure the decision.

When a decision depends on a function, data shape, query or order of operations, show the smallest example that lets the reader follow it. For a module boundary, try a public signature, one call with real values and the exact result in the next paragraph. [The timecard check](journey/architecture/module-boundaries/lesson.mdx) lets a reader see which policy stays inside the module and what both callers still need to know. If the signature alone can’t establish a guarantee, name the assumption or show the relevant lines of the implementation.

Use fenced code tagged `ts` by default. Choose a language such as `python` or `sql` when its behavior matters. Use `text` for plain output. The preview adds highlighting at build time. Explain unfamiliar syntax where it first matters. Keep lines short enough to preserve indentation on a phone.

During review, ask the learner to trace the inputs, result and one changed case. Ask the instructor whether the code is valid in context, agrees with the prose and visuals, and earns its place. Where is the reader still guessing what a call does? Check the rendered language, colors and line breaks at 320 px and desktop widths.

## Give each visual one job

- **Illustrate** with `<Illustration id="…" />`. Draw the relationship in a still when space alone explains it. For timing or causality, let a recognizable object move between stable, labeled places. Change the receiving state on arrival. Keep the unaffected record visible. [Sequence](journey/shared/Sequence.tsx) supplies playback, captions, replay and reduced-motion stepping for preview illustrations. Render the settled scene for each zero-based step.
- **Investigate** with `<Exercise id="…" title="…" />`. Start with a useful result. A reader should see which decision changes which consequence, repeat it and change their mind freely. Skip setup screens, scores and progress tracking.
- Hold the workload or failure fixed while the reader changes a design where possible. If the skill is diagnosis, let them choose evidence or test a competing explanation. A timing control earns its place when it exposes a guarantee or a limit. If it only makes the reader hunt for the right number, change the control.
- Use the reader’s warm paper, indigo accents and type. Give the cause and result more space than controls. Build the actual objects in the story, such as a ticket and a billing calendar. Reserve motion for the mechanism. Label states in words and offer the same explanation with motion off.

## Deliver the working lesson

Keep the slug stable. Edit the lesson in `lesson.mdx` or the discipline introduction in `introduction.mdx`. Git keeps earlier drafts. Give each new visual a fresh ID. Under `illustrations/<id>/` or `exercises/<id>/`, pair `prompt.md` with a no-props default export in `Illustration.tsx` or `Exercise.tsx`. Record purpose, what the reader already knows, labels, causal changes, assumptions, accessibility and checkable outcomes in every brief. Briefs stay out of the running app.

Check every branch against the prose. Open the page in the [prototype](../PROTOTYPE.md), inspect desktop and 320 px screenshots, then try keyboard operation, reduced motion, replay and skipping ahead. Check that the outline matches the headings and the next link opens the right lesson.
