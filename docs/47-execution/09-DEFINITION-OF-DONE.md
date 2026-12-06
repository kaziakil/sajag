# 09 — Definition of Done (DoD) (Prompt 56)

**Work Package:** `ST06-PH13-WP01`

A sprint item or release gate is **Done** only when **all** applicable checks pass with verifiable evidence:

1. **Automated Checks Clean:** `pnpm typecheck`, `pnpm lint`, `pnpm test` (`111+` tests), `android-app` Vitest (`5+` tests), `pnpm build`, and Playwright E2E (`12+` tests) pass on `main` after the final commit.
2. **Environment & Migration Verified (for infra/deploy tasks):** Executed against live Neon/Upstash/Vercel staging with zero unhandled 5xx errors and `/api/health` returning `200 OK`.
3. **Privacy & Security Verified:** PII/OTP redaction verified in logs and database rows; no secrets committed; rate limiting active.
4. **Device & Bangla UX Verified (for user-facing tasks):** Tested on 360px mobile viewport and/or physical Android device with readable Bangla typography and accurate 4-verdict guidance.
5. **Governance & Documentation Updated:** Relevant runbooks, defect logs, and `docs/01-governance/` status registers updated and committed to `main`.
