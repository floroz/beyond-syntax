# Deploying Beyond Syntax from GitHub

[**beyond-syntax.pages.dev**](https://beyond-syntax.pages.dev/) is the public site. We chose Cloudflare Pages for its short, free address. This replaces the Workers hosting plan in [ADR 0001](adr/0001-mvp-stack-hosting-and-analytics.md). Keep the hostname stable so shared links and readers’ locally saved lesson paths continue to work.

## Production and previews

The Cloudflare Pages project `beyond-syntax` is [connected to GitHub](https://developers.cloudflare.com/pages/get-started/git-integration/). Use the following settings for a fresh build.

| Setting | Value |
| --- | --- |
| Repository | [floroz/beyond-syntax](https://github.com/floroz/beyond-syntax) |
| Production branch | `main` |
| Root directory | Repository root |
| Node version | `NODE_VERSION=24` |
| Build command | `npm run build` |
| Output directory | `dist` |

The [CI workflow](../.github/workflows/ci.yml) and Pages run independently. Wait for CI before merging because a failed check on `main` cannot stop an ongoing deployment. Use the [preview link](https://developers.cloudflare.com/pages/configuration/preview-deployments/) on a pull request to review the change before merging. Previews and production have separate browser storage.

## Verify a deployment

1. Open the [homepage example](https://beyond-syntax.pages.dev/#example), choose a database and follow the result into the replication lesson.
2. Open [Replication and read consistency](https://beyond-syntax.pages.dev/preview/distributed/replication-and-read-consistency) in a fresh tab. Refresh and verify that the essay renders both times. Pages [falls back to the app](https://developers.cloudflare.com/pages/configuration/serving-pages/#single-page-application-spa-rendering) for direct lesson links as long as the build has no top-level `404.html`.
3. Return to the homepage and check that the resume link reopens the lesson. Once Web Analytics is enabled, verify [navigation within the app](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/).
