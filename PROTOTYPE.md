# Beyond Syntax · Reader review

[Open the homepage](http://127.0.0.1:5173/) · [Curriculum](http://127.0.0.1:5173/curriculum)

The curriculum includes six introductions, 41 lessons and a [closing incident](http://127.0.0.1:5173/curriculum/reopening). The [review reports](curriculum/reviews/README.md) cover simulated learner and instructor reviews and suggest questions for practicing engineers.

## Review Software Architecture and Design

Open the [introduction](http://127.0.0.1:5173/curriculum/architecture) or jump straight to [API contracts](http://127.0.0.1:5173/curriculum/architecture/api-contracts).

In the API lesson, pause when the app gets a reference. Which record changed? Compare the two designs at 11:59, then interrupt the connection to billing. What can the app promise before it gets a reply?

When writing a lesson or designing an illustration or exercise, follow the [authoring guide](curriculum/authoring.md).

## Review Performance and Scalability

Open the [Performance and Scalability section](http://127.0.0.1:5173/curriculum#performance). Read the [introduction](http://127.0.0.1:5173/curriculum/performance) or choose any of the six lessons. In [Tail latency and throughput](http://127.0.0.1:5173/curriculum/performance/tail-latency-and-throughput), follow player 3. Switch to **Script waits for reply + 3 ms**. Why did the measured delay fall even though the leaderboard stayed the same?

Use the outline to jump between sections. On a phone, open it from the current heading. Follow the links at the end of each essay to move through the discipline. The homepage and Curriculum offer to reopen the last lesson that loaded successfully. Try skipping an exercise. Can you explain the result from the worked answer alone?

### Authoring a lesson

Give each discipline an unnumbered `introduction.mdx` beside its README. In the [journey index](curriculum/journey/README.md), follow the introduction link with ` · ` and a short reason to read. After each numbered lesson link, use the same separator and a question from the actual case. Those lines appear in the curriculum.

Start the introduction with a situation a newcomer can recognize. Explain the decision this subject helps them make, work through a small example and let them consider one change. Name any background they need. End with the question that makes the first lesson worth opening. Ask a reader to explain why they would start there before they see the lesson. Introductions are optional and leave the last lesson link alone.

The [journey index](curriculum/journey/README.md) supplies the order. The folder below `curriculum/journey/` supplies the URL after `/curriculum/`. Keep its slug stable. Edit the essay in `lesson.mdx`. Its first heading supplies the title. Second- and third-level headings supply the numbered outline. Tables, inline calculations and fenced code render in the essay. Local components can be imported directly for custom layouts. The compiler strips `<Editorial>` content from the reader.

Use `<Illustration id="player-three" />` to explain a sequence and `<Exercise id="arrival-pattern" title="How does the script change the waits?" />` where readers should act. See the [illustration brief](curriculum/journey/performance/tail-latency-and-throughput/illustrations/player-three/prompt.md) and [exercise brief](curriculum/journey/performance/tail-latency-and-throughput/exercises/arrival-pattern/prompt.md). Give each new visual a fresh ID. Beside its brief, default-export a React component in `Illustration.tsx` or `Exercise.tsx` that manages its own interaction state. Keep lesson-specific styles scoped. Verify controls with a keyboard and provide a reduced-motion path to the same outcome.

Vite discovers implementations automatically. The application never invokes a generator or imports a brief. Put pure model checks in a colocated `*.test.ts` file. Run `npm run check` and both browser suites below.

## Review the homepage

The [homepage](http://127.0.0.1:5173/) offers a question from each of the six disciplines. [Try an example](http://127.0.0.1:5173/#example) follows one profile edit from Leeds to York. Why can both databases show York while the browser still shows Leeds?

Choose **Wait for replica** for the editor. Raise the lag from 80 to 360 ms. The result should change from 92 to 372 ms, while the primary stays at 120 ms. Now ask for the fastest answer a visitor could use. Follow **Read the replication lesson** and check that the recap describes that last choice. Opening the lesson directly starts without the recap.

The [homepage manuscript](curriculum/landing/example.mdx) has separate briefs for the [animated explanation](curriculum/landing/illustration/prompt.md) and [routing experiment](curriculum/landing/exercise/prompt.md).

## Running locally

Use Node.js 22.18 or newer and npm. From the project root, run `npm ci` on a fresh checkout and `npm run dev` to serve the links above. The app uses React 19, strict TypeScript 7 and Vite 8 with Rolldown and Oxc. Oxlint and Oxfmt handle lint and formatting. No backend, accounts, API keys or external font requests are required.

- `npm run check` checks formatting, lint, model tests, types and the production build.
- `npm run test:e2e` exercises the development version in installed Chrome.
- `npm run test:preview` builds and tests the production version on port 4173.
- For other engines use `npx playwright install webkit firefox` and set `BROWSER_CHANNEL=webkit` or `BROWSER_CHANNEL=firefox` before the test command. Set `CAPTURE=1` to save layout screenshots with the Playwright results.

The browser stores only the most recently opened lesson path under `beyond-syntax.lastLesson`. Exercise and outline settings last only while the lesson is open. If storage is unavailable, the resume link lasts until reload. **Report a bug** prepares an editable email for review. Only you can send it.
