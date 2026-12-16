# Use React, TypeScript and Vite with Cloudflare hosting and analytics

**Accepted · 16 December 2026**

The MVP should make it easy to find a lesson, try a decision and explain its consequences. Keep the existing React and TypeScript single-page application, build it with Vite and serve the static files through Cloudflare. This lets us spend time on the lessons and navigation without operating a backend for learner progress.

## Returning to a lesson

Anyone can open a shared lesson link without an account. Save progress and notes automatically in `localStorage` so learners can refresh or return in the same browser. Tell learners that their data stays in this browser and that clearing site data erases it. If storage is unavailable, keep the lesson usable and warn that reloading will lose progress.

We accept the risk of lost progress. Leave import and export out of the MVP because managing backups puts the work of switching devices on learners. [Accounts and cross-device progress](0002-supabase-authentication-and-lesson-progress.md) are deferred.

## What we can learn from analytics

Use Cloudflare Web Analytics for traffic and performance, including [navigation within the app](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/). It [doesn't support custom events](https://developers.cloudflare.com/web-analytics/faq/). Page views cannot tell us whether someone completed a lesson or understood it. To judge lesson quality, watch learners navigate the essay and ask them to explain what changes when a constraint changes.
