# Defer Supabase authentication and cross-device lesson progress

**Deferred · 16 December 2026**

The [MVP](0001-mvp-stack-hosting-and-analytics.md) remembers only the last lesson opened in this browser. Defer accounts until the lessons have proved useful to practicing engineers. Look for learners who can find their way through an essay and explain how a changed constraint affects their decision. Until then, account setup, data protection and authentication tests would take time away from improving the lessons.

## Approach when we need synchronization

Use Supabase Auth for [Google and GitHub sign-in](https://supabase.com/docs/guides/auth/social-sign-in) and [managed PostgreSQL](https://supabase.com/docs/guides/database/overview) as the source of truth for saved progress. The browser can call the [generated HTTPS API](https://supabase.com/docs/guides/api) through the Supabase JavaScript SDK without a separate application server.

We prefer PostgreSQL to Firebase Auth with Firestore for its SQL constraints, ownership policies and the option to move the data to another PostgreSQL host. Moving authentication and replacing the generated API would still take work.

## Safeguards for implementation

- Ship only the [publishable key](https://supabase.com/docs/guides/getting-started/api-keys). Deny anonymous access to saved progress and grant signed-in learners only the operations they need.
- Manage grants and [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) in version-controlled migrations. Test the API with two accounts and a signed-out client. Only the owner may read or change a record, and updates must preserve ownership.
- Enforce data integrity in PostgreSQL. Learners can claim their own completion because it records participation and carries no credential. Revisit this trust decision if completion ever grants a benefit.
- Confirm saves only after the server acknowledges them. Show failures and allow retries. Review usage limits and [inactivity pauses](https://supabase.com/pricing) before enabling synchronization.

Decide when to offer sign-in, which lesson data to synchronize and how to handle existing browser progress when this work begins.
