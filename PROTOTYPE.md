# Beyond Syntax · Prototype review

[Open the prototype](http://127.0.0.1:5173/) · [Learning map](http://127.0.0.1:5173/map) · [Compare three openings](http://127.0.0.1:5173/prototype?variant=A)

This slice includes two lessons each from 01 and 05. The scenarios, timestamps and workloads are fictional. The recaps identify the sources behind the concepts. The full first release still needs the remaining lessons and review with practicing engineers.

## A first walkthrough

1. On the home page choose **Nearest replica**. Watch what reaches your browser. Select **Continue this lesson**, then enter a name or skip. The same result should be there.
2. Set the lag to **360 ms**. Try **Sleep 100 ms**, then **Wait for replica**. Let each finish. Open **Compare runs → Step through**. At 112 ms one read has already returned the old address. Move to 372 ms to see what the other read bought with the extra wait.
3. Switch to **Guided view**. This presents the same essay in four steps with suggested experiments. Go to **New case** and explain whether passing a version marker to a colleague is enough. Compare your reasoning with the author's, then read the takeaway.
4. Visit the map. Start a different lesson, pause partway through its experiment and leave. Choose **Resume** to see how returning feels. A lesson counts once you have seen the outcome and reached the end, in either order. Writing a note is optional.
5. Check the [01 recap](http://127.0.0.1:5173/recap/01) and [05 recap](http://127.0.0.1:5173/recap/05) for saved notes, takeaways and sources.

## Where the decision changes

| Lesson | Try this | What to look for |
| --- | --- | --- |
| [01.01 · Requirements elicitation](http://127.0.0.1:5173/lesson/01.01) | Import every 15 minutes. Move approval A from 15:32 to 15:48, then try five-minute imports. | A can still make the bank cutoff at the cost of more ledger locks. B arrives too late for any schedule. |
| [01.03 · Stocks and flows](http://127.0.0.1:5173/lesson/01.03) | Clear 400 once. Run 20 workdays, then prevent 20 returns each day and replay. | The queue ends at 600 or 200. Drag the comparison slider to day 10. |
| [05.08 · Replication lag](http://127.0.0.1:5173/lesson/05.08?view=guided) | Compare a fixed pause with waiting for v42 under longer lag. | Sleeping gives v41 in 112 ms. Waiting gives v42 in 372 ms. |
| [05.11 · Retry amplification](http://127.0.0.1:5173/lesson/05.11?view=guided) | Give each layer three attempts, then retry only at the gateway. | The worst case falls from 27 database calls to three. Follow the counts layer by layer. |

## Creative decisions to review

The [essay opening](http://127.0.0.1:5173/prototype?variant=A) puts the premise beside the experiment. The [index](http://127.0.0.1:5173/prototype?variant=B) leads with four questions. The [lab](http://127.0.0.1:5173/prototype?variant=C) drops the reader into the address change. Switch with the arrow keys or the floating controls in development. All three use the same local progress.

- Which opening gets you to a meaningful choice fastest? Can you tell what you’ll learn before you choose?
- Try one lesson as a continuous essay, then switch to the guided view on a phone-sized screen. Where would you want the explanation and experiment visible together?
- Before opening **Compare reasoning**, explain what changed in the new case. If the diagram made the original outcome clear, did it also help you reason about this one?

## Running locally

Use Node.js 22.18 or newer and npm. From the project root, run `npm ci` on a fresh checkout and `npm run dev` to serve the links above. The app uses React 19, strict TypeScript 7 and Vite 8 with Rolldown and Oxc. Oxlint and Oxfmt handle lint and formatting. No backend, accounts, API keys or external font requests are required.

- `npm run check` checks formatting, lint, model tests, types and the production build.
- `npm run test:e2e` exercises the development version in installed Chrome, including the three openings.
- `npm run test:preview` builds and tests the production version on port 4173. The design switcher stays in development.
- For other engines use `npx playwright install webkit firefox` and set `BROWSER_CHANNEL=webkit` or `BROWSER_CHANNEL=firefox` before the test command. Set `CAPTURE=1` to save layout screenshots with the Playwright results.

The name, notes, up to five distinct outcomes per lesson and unfinished experiments stay in this browser under `beyond-syntax.prototype.v1`. A private window gives you a fresh visit without clearing your usual progress. If storage is unavailable, state lasts until reload. A copied lesson URL omits your profile and choices. **Report a bug** prepares an editable email for review. Only you can send it.
