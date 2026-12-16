# Deploying Beyond Syntax from GitHub

**Deployment guide for [ADR 0001](adr/0001-mvp-stack-hosting-and-analytics.md) · Sources checked 16 December 2026**

GitHub Actions checks the code. Cloudflare Workers Builds publishes previews and the public site. Cloudflare [recommends Workers for new sites](https://developers.cloudflare.com/pages/get-started/). We can [serve a static directory](https://developers.cloudflare.com/workers/static-assets/) without writing a Worker script. [Static asset requests are free and unlimited](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/). [Build minutes have a separate free allowance](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/).

## Choose the public address

Use the [included hostname](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/#configure-workersdev) at `https://<worker-name>.<account-subdomain>.workers.dev`. For example, a Worker named `beyond-syntax` under an account subdomain of `example` would serve `https://beyond-syntax.example.workers.dev`. Choose the names before sharing the site. Cloudflare recommends a custom domain for production, but its free address suits this early, non-critical MVP.

## Shared lesson links

Cloudflare’s [SPA configuration](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/#configuration) serves `index.html` for browser navigations that miss a file. React can then resolve a lesson URL on first visit or refresh. Use this example for a root-level `wrangler.jsonc`, setting the compatibility date when creating the Worker.

```json
{
  "name": "beyond-syntax",
  "compatibility_date": "2026-12-16",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
```

## GitHub Actions checks

1. On `pull_request` and pushes to `main`, check out the commit, select Node 24, run `npm ci`, then `npm run check`. The [project scripts](../package.json) check formatting, lint, run unit tests, type-check and build `dist/`.
2. Run `npx playwright install --with-deps chromium`, then `BROWSER_CHANNEL=chromium TEST_PREVIEW=1 npm run test:e2e`. The [Playwright configuration](../playwright.config.ts) starts Vite preview against that build. The `test:preview` shortcut would rebuild it.
3. Wait for checks to pass before merging. Use [required status checks on the protected branch](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) where the repository plan allows. Cloudflare builds independently on push, so a failed check on `main` cannot stop an ongoing deployment.

## Cloudflare builds and previews

1. Connect the GitHub repository to [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/). Use the same Worker name as in `wrangler.jsonc`. Build with `npm run build` and deploy with `npx wrangler deploy` on `main`. Keep deployment credentials and deploy steps out of GitHub Actions.
2. Under **Settings → Build → Branch control**, [enable Preview Builds](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/#configure-preview-builds) for other branches. Use `npx wrangler preview` with [Wrangler 4.135.0 or later](https://developers.cloudflare.com/workers/previews/). Each push builds that branch. Preview URLs are public by default.
3. Open a PR and check the [Cloudflare comment](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/#pull-request-comment). Push a revision and verify that the same preview link shows the change. Use the immutable deployment URL to compare a specific revision. Preview and public hosts have separate browser storage.

## First deployment check

In a fresh browser, open `/lesson/05.08` directly as in the [journey tests](../tests/journey.spec.ts). Refresh and check that the lesson renders both times. A 200 response alone cannot confirm that React rendered the lesson. Once Web Analytics is enabled, verify [History API navigation](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/). Page views cannot establish completion, and Cloudflare [does not support custom events](https://developers.cloudflare.com/web-analytics/faq/#does-web-analytics-support-custom-events).
