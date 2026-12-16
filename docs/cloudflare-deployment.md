# Deploying Beyond Syntax from GitHub

**Research note · Sources accessed 16 December 2026 · Proposed setup**

Use **Workers Static Assets** and let **GitHub Actions** publish the Vite build that passed the browser tests. This fits the [MVP architecture](adr/0001-mvp-stack-hosting-and-analytics.md). Cloudflare [recommends Workers for new sites](https://developers.cloudflare.com/pages/get-started/). We can [serve a static directory](https://developers.cloudflare.com/workers/static-assets/) without writing a Worker script. Cloudflare lists [static asset requests as free and unlimited](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/).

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

## One workflow, one build per run

1. On `pull_request` and pushes to `main`, check out the commit, select Node 24, run `npm ci`, then `npm run check`. The [project scripts](../package.json) check formatting, lint, run unit tests, type-check and build `dist/`.
2. Run `npx playwright install --with-deps chromium`, then `BROWSER_CHANNEL=chromium TEST_PREVIEW=1 npm run test:e2e`. The [Playwright configuration](../playwright.config.ts) starts Vite preview against that build. The `test:preview` shortcut would rebuild it.
3. In the same job, give the final deploy step [this GitHub condition](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts#github-context) — `if: github.event_name == 'push' && github.ref == 'refs/heads/main'`. GitHub also [requires earlier steps to succeed by default](https://docs.github.com/en/actions/reference/workflows-and-actions/expressions#status-check-functions). Deploy the existing `dist/` with `cloudflare/wrangler-action@v4` and `command: deploy`.

Follow Cloudflare’s [GitHub Actions authentication and workflow example](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/#1-authentication). Create an **Edit Cloudflare Workers** token scoped to the target account. Store `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as GitHub Actions secrets and pass them only to the deploy step as `apiToken` and `accountId`.

**Alternative.** [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/#get-started) can connect to GitHub and build on push. Choose it if Cloudflare should own builds and deployments. Leave it disconnected when Actions publishes production to avoid two deployments for one push.

## First deployment check

Use the provided [`workers.dev` address](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) for initial checks. Pick a stable [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) before inviting learners to save progress. [Browser storage is scoped to the origin](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage), so the new hostname cannot read progress saved on the old one.

In a fresh browser, open `/lesson/05.08` directly as in the [journey tests](../tests/journey.spec.ts). Refresh and check that the lesson renders both times. A 200 response alone cannot confirm that React rendered the lesson. Once Web Analytics is enabled, verify [History API navigation](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/). Page views cannot establish completion, and Cloudflare [does not support custom events](https://developers.cloudflare.com/web-analytics/faq/#does-web-analytics-support-custom-events).
