[![Beyond Syntax — Engineering judgment, one decision at a time.](docs/banner.png)](https://beyond-syntax.pages.dev/)

[![CI](https://github.com/floroz/beyond-syntax/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/floroz/beyond-syntax/actions/workflows/ci.yml)

**[Beyond Syntax](https://beyond-syntax.pages.dev/)** is a collection of short, interactive essays for practicing software engineers. Make a prediction, try a design, then change one constraint and see whether your reasoning still holds.

For example, you save a new shipping address and refresh the page. **Why does the old address come back?** The homepage lets you read from the primary database, ask a replica immediately, or wait for it to catch up. Compare the address you get with the time you spend waiting.

[Try the example](https://beyond-syntax.pages.dev/#example) · [Explore the curriculum](https://beyond-syntax.pages.dev/preview) · [Read the replication lesson](https://beyond-syntax.pages.dev/preview/distributed/replication-and-read-consistency)

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://127.0.0.1:5173). The app uses React, TypeScript and Vite. Each [MDX essay](curriculum/journey/README.md) lives alongside its illustrations and exercises.

## Verify a change

`npm run check` checks formatting, runs lint and unit tests, type-checks the app and builds `dist/`. To test that build in Chromium, run the following commands after the checks pass.

```sh
npx playwright install chromium
BROWSER_CHANNEL=chromium TEST_PREVIEW=1 npm run test:e2e
```

[GitHub Actions](.github/workflows/ci.yml) runs both checks on pull requests and pushes to `main`. See the [deployment guide](docs/cloudflare-deployment.md) for hosting and preview settings.
