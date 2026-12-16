# Use React, TypeScript and Vite with Cloudflare hosting and analytics

**Accepted · 16 December 2026**

The MVP should make it easy to find a lesson, try a decision and explain its consequences. Keep the existing React and TypeScript single-page application, build it with Vite and serve the static files through Cloudflare. This lets us spend time on the lessons and navigation without operating a backend.

## Reviewing and publishing lessons

Host the source on GitHub. Run checks and browser tests in GitHub Actions. Connect the repository to Cloudflare Workers Builds for [pull request previews](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/#pull-request-comment) and publish `main` through Workers Static Assets. Cloudflare posts a preview link on the PR and updates the same URL on subsequent pushes. Reviewers can try an exercise on a phone and revisit it after feedback without a separate staging site.

We accept a second build on Cloudflare to get automatic previews without maintaining deployment scripts in GitHub Actions. Check that tests pass before merging because a push to `main` triggers deployment independently. See the [deployment guide](../cloudflare-deployment.md).

## Public MVP address

Use the free [`workers.dev` address](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) for the public MVP. Keep the Worker name and account subdomain stable. Defer buying a domain until the lessons have proved useful. A later hostname change would leave [the last lesson link](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) on the original site, so plan for that before moving learners.

## Returning to a lesson

Anyone can open a shared lesson link directly. Opening a page tells us nothing about what someone read or understood. Keep only the canonical path of the last lesson opened in `localStorage`. The homepage and map use it to reopen that lesson from the beginning. A preview replaces the same link. If storage is unavailable, navigation still works and the link lasts until reload.

Notes, comparisons and exercise state live only in the open lesson. No name or account is required. [Accounts and synchronization](0002-supabase-authentication-and-lesson-progress.md) remain deferred.

## What we can learn from analytics

Use Cloudflare Web Analytics for traffic and performance, including [navigation within the app](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/). It [doesn't support custom events](https://developers.cloudflare.com/web-analytics/faq/). Page views cannot tell us whether someone understood a lesson. To judge lesson quality, watch learners navigate the essay and ask them to explain what changes when a constraint changes.
