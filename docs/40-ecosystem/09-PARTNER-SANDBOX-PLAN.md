# 09 — Partner Sandbox Plan (`src/server/ecosystem/partner-sandbox.ts`)

- Isolated `environment: "sandbox"` registry accepting synthetic organisations and synthetic indicators only.
- Zero access to production user submissions, personal data, or live moderation queues.
- Tested via `tests/unit/ecosystem-partner.test.ts`.
