# Use Supabase for learner accounts and progress, and Cloudflare for hosting and analytics

**Accepted · 16 December 2026**

Learners should be able to sign in on another device and pick up where they left off. For the MVP, the single-page application will use Supabase Auth for Google and GitHub sign-in and managed PostgreSQL as the sole persistent store for progress. This supersedes the local-only progress and deferred accounts decisions in the original product requirements (P3 and §6). Browser-local progress belongs to the prototype only.

## Why these services

One Supabase project provides [social sign-in](https://supabase.com/docs/guides/auth/social-sign-in), [managed PostgreSQL](https://supabase.com/docs/guides/database/overview) and a [generated HTTPS API](https://supabase.com/docs/guides/api). The browser calls that API through the Supabase JavaScript SDK. We can enforce ownership in PostgreSQL without operating a separate application server. We considered Firebase Auth and Firestore, but prefer SQL constraints and access policies and the option to move the data to another PostgreSQL host. Moving authentication and replacing the generated API would still take work.

Cloudflare lets us serve the static application and measure traffic and performance with one provider. [Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/) tracks navigation within the SPA. We accept the [lack of custom events](https://developers.cloudflare.com/web-analytics/faq/) and won't infer lesson completion from page views.

## Consequences and safeguards

- **Anyone can call the API outside the app.** Ship only the [publishable key](https://supabase.com/docs/guides/getting-started/api-keys). Keep privileged credentials out of the browser. Deny anonymous access to progress and grant signed-in learners only the operations they need.
- **PostgreSQL enforces learner isolation.** Manage grants and [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) policies in version-controlled migrations. Check ownership on reads and writes, including the resulting owner after an update. Test with two accounts and a signed-out client to verify that only the owner can read or change their progress.
- **Learners control their own requests.** Enforce data integrity in the database. We accept that someone could claim their own completion because progress records participation and carries no credential. Revisit this trust decision if completion ever grants a benefit.
- **Saving depends on Supabase availability.** Only report a successful save after the server confirms it. Make failed saves visible and allow retry. Monitor usage for abuse and quota pressure, and review the [free plan's inactivity pause](https://supabase.com/pricing) before launch.

The progress schema and the point in the learner journey when sign-in is requested remain open.
