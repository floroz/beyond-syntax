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

## Search and link previews

The build renders every public route as HTML, including the essays and their links. The [page catalog](../src/PageHead.tsx) derives titles, questions and summaries from the same material as the readers. The [static build](../src/prerender.tsx) writes the sitemap, robots file and a [1200 × 630 PNG](../src/socialCard.tsx) for each route. Adding a lesson to the reading order includes it automatically. Add standalone routes to the page catalog as well.

The [route aliases](../src/journey/routes.ts) keep `/map`, `/preview` and the old introduction and lesson paths readable. Each gets the same static HTML as its destination. On startup the browser replaces the old address, preserving the query and fragment. Only canonical pages belong in the sitemap.

Canonical links and image URLs point to production, including on previews. Cloudflare [marks preview deployments as noindex](https://developers.cloudflare.com/pages/configuration/preview-deployments/#x-robots-tag-noindex-on-preview-deployments). To check an unpublished image, open its path on the preview host.

## Verify a deployment

1. Open the [homepage example](https://beyond-syntax.pages.dev/#example), choose a database and follow the result into the replication lesson.
2. Open [Replication and read consistency](https://beyond-syntax.pages.dev/curriculum/distributed/replication-and-read-consistency) in a fresh tab. Refresh and verify that the essay renders both times. Check the page source for the essay text and its own `og:image`. Pages [serves extensionless routes](https://developers.cloudflare.com/pages/configuration/serving-pages/#route-matching) from matching HTML files. Unknown paths should return the generated `404.html` with HTTP status 404.
3. Return to the homepage and check that the resume link reopens the lesson. Once Web Analytics is enabled, verify [navigation within the app](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/).
