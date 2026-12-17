# Beyond Syntax · Prototype review

[Open the prototype](http://127.0.0.1:5173/) · [Learning map](http://127.0.0.1:5173/map) · [Compare three openings](http://127.0.0.1:5173/prototype?variant=A)

This slice includes two lessons each from 01 and 05. The scenarios, timestamps and workloads are fictional. The recaps identify the sources behind the concepts. The full first release still needs the remaining lessons and review with practicing engineers.

The separate [preview index](http://127.0.0.1:5173/preview) opens six introductions, 41 lessons and a [closing incident](http://127.0.0.1:5173/preview/reopening). Each page opens in **Revised**. Choose **Original** to compare the earlier manuscript. The [review reports](curriculum/reviews/README.md) cover simulated learner and instructor reviews and suggest questions for practicing engineers.

## Compare Software Architecture and Design

Open the [introduction](http://127.0.0.1:5173/preview/architecture) or jump straight to [API contracts](http://127.0.0.1:5173/preview/architecture/api-contracts). Choose **Original** to read the [earlier manuscript](http://127.0.0.1:5173/preview/architecture/api-contracts?version=original). The introduction, outline and neighboring lessons follow your edition. The old exercise placeholders are preserved for comparison.

In the revised API lesson, pause when the app gets a reference. Which record changed? Compare the two designs at 11:59, then interrupt the connection to billing. What can the app promise before it gets a reply?

When writing a lesson or designing an illustration or exercise, follow the [authoring guide](curriculum/authoring.md).

## Review Performance and Scalability

Open the [discipline preview on the learning map](http://127.0.0.1:5173/map#performance). Read the [introduction](http://127.0.0.1:5173/preview/performance) or choose any of the six lessons. In [Tail latency and throughput](http://127.0.0.1:5173/preview/performance/tail-latency-and-throughput), follow player 3. Switch to **Script waits for reply + 3 ms**. Why did the measured delay fall even though the leaderboard stayed the same?

Use the outline to jump between sections. On a phone, open it from the current heading. Follow the links at the end of each essay to move through the discipline. The homepage and map offer to reopen the last lesson you opened, including previews. Try skipping an exercise. Can you explain the result from the worked answer alone?

### Authoring a preview

Give each discipline an unnumbered `introduction.mdx` beside its README. In the [journey index](curriculum/journey/README.md), follow the introduction link with ` · ` and a short reason to read. After each numbered lesson link, use the same separator and a question from the actual case. Those lines appear on the map and preview index.

Start the introduction with a situation a newcomer can recognize. Explain the decision this subject helps them make, work through a small example and let them consider one change. Name any background they need. End with the question that makes the first lesson worth opening. Ask a reader to explain why they would start there before they see the lesson. Introductions are optional and leave the last lesson link alone.

The [journey index](curriculum/journey/README.md) supplies the order. The folder below `curriculum/journey/` supplies the URL after `/preview/`. Keep its slug stable. Edit the essay in `lesson.mdx`. Its first heading supplies the title. Second- and third-level headings supply the numbered outline. Tables, inline calculations and fenced code render in the essay. Local components can be imported directly for custom layouts. The compiler strips `<Editorial>` content from the reader.

Use `<Illustration id="player-three" />` to explain a sequence and `<Exercise id="arrival-pattern" title="How does the script change the waits?" />` where readers should act. See the [illustration brief](curriculum/journey/performance/tail-latency-and-throughput/illustrations/player-three/prompt.md) and [exercise brief](curriculum/journey/performance/tail-latency-and-throughput/exercises/arrival-pattern/prompt.md). Give each new visual a fresh ID. Beside its brief, default-export a React component in `Illustration.tsx` or `Exercise.tsx` that manages its own interaction state. Keep lesson-specific styles scoped. Verify controls with a keyboard and provide a reduced-motion path to the same outcome.

Vite discovers implementations automatically. The application never invokes a generator or imports a brief. Put pure model checks in a colocated `*.test.ts` file. Run `npm run check` and both browser suites below.

## Review the homepage

The [homepage](http://127.0.0.1:5173/) introduces the purpose of the lessons. [What you’ll learn](http://127.0.0.1:5173/#curriculum) shows a question from each available discipline and the estimated time for its lessons. Open a row to read its introduction and choose a lesson or expand the list of five disciplines in development.

Open [Try an example](http://127.0.0.1:5173/#example) and ask the replica immediately. Why does it show the old address even though the save succeeded? Then ask the primary or wait for the replica. Both show the saved address. Predict which will be faster if the replica takes 360 ms to catch up, then check the comparison.

Continue into the lesson to see your original read. Changing the delay in the comparison leaves that read intact.

## Review the new 05.08 essay

1. Open [Replication lag](http://127.0.0.1:5173/lesson/05.08) directly. The full lesson is scrollable. The MDX previews share its outline and reading controls. Its old guided links open the corresponding section of the essay.
2. Follow the write from commit to receipt to replay. Which version can the replica serve between the last two events?
3. At **Reading after a write**, read from the replica and then the primary. A previous run from the home page can carry into this example. The two reads start from the same save.
4. Under **Session guarantees**, choose **Wait for v42**. Try **Sleep 100 ms** at 80 ms of lag, then try it again at 360 ms. Compare with waiting for v42 at the longer lag. Choose **Compare runs → Step through** to inspect what the client knows at 112 ms.
5. Under **A different reader**, consider the shipment decision before choosing **Reveal explanation**. The explanation is written by the author. There is no text submission or grading.
6. Visit the map during a read and choose **Resume**. The essay opens at the beginning with fresh experiments.

## Where the decision changes

| Lesson | Try this | What to look for |
| --- | --- | --- |
| [01.01 · Requirements elicitation](http://127.0.0.1:5173/lesson/01.01) | Import every 15 minutes. Move approval A from 15:32 to 15:48, then try five-minute imports. | A can still make the bank cutoff at the cost of more ledger locks. B arrives too late for any schedule. |
| [01.03 · Stocks and flows](http://127.0.0.1:5173/lesson/01.03) | Clear 400 once. Run 20 workdays, then prevent 20 returns each day and replay. | The queue ends at 600 or 200. Drag the comparison slider to day 10. |
| [05.08 · Replication lag](http://127.0.0.1:5173/lesson/05.08) | Compare a fixed pause with waiting for v42 under longer lag. | Sleeping gives v41 in 112 ms. Waiting gives v42 in 372 ms. |
| [05.11 · Retry amplification](http://127.0.0.1:5173/lesson/05.11?view=guided) | Give each layer three attempts, then retry only at the gateway. | The worst case falls from 27 database calls to three. Follow the counts layer by layer. |

## Creative decisions to review

The three earlier openings remain available for comparison. The [essay opening](http://127.0.0.1:5173/prototype?variant=A) puts the premise beside the experiment. The [index](http://127.0.0.1:5173/prototype?variant=B) leads with four questions. The [lab](http://127.0.0.1:5173/prototype?variant=C) drops the reader into the address change. Switch with the arrow keys or the floating controls in development.

- Which opening gets you to a meaningful choice fastest? Can you tell what you’ll learn before you choose?
- Does the first diagram in 05.08 make the difference between receiving and applying a change clear? Is there enough context before each decision?
- Before choosing **Reveal explanation**, explain what changed for the colleague. If the diagram made the original outcome clear, did it also help you reason about this one?

## Running locally

Use Node.js 22.18 or newer and npm. From the project root, run `npm ci` on a fresh checkout and `npm run dev` to serve the links above. The app uses React 19, strict TypeScript 7 and Vite 8 with Rolldown and Oxc. Oxlint and Oxfmt handle lint and formatting. No backend, accounts, API keys or external font requests are required.

- `npm run check` checks formatting, lint, model tests, types and the production build.
- `npm run test:e2e` exercises the development version in installed Chrome, including the three openings.
- `npm run test:preview` builds and tests the production version on port 4173. The design switcher stays in development.
- For other engines use `npx playwright install webkit firefox` and set `BROWSER_CHANNEL=webkit` or `BROWSER_CHANNEL=firefox` before the test command. Set `CAPTURE=1` to save layout screenshots with the Playwright results.

The browser stores only the most recently opened lesson path under `beyond-syntax.lastLesson`. Notes, comparisons and outline settings last only while the lesson is open. If storage is unavailable, the resume link lasts until reload. **Report a bug** prepares an editable email for review. Only you can send it.
