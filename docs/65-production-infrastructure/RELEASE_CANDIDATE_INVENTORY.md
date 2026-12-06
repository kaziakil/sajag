# Release Candidate Inventory — SAJAG (`v1.0.0-rc.1`)

- **Release Tag Candidate:** `v1.0.0-rc.1` (`package.json` version `0.1.0`)
- **Git Baseline:** `main` @ `7468bc0` (Sprint 17 complete; Sprint 18 added in `docs/65-production-infrastructure/`)
- **Completed Work Packages:** Stages 1–6 (`ST06-PH01` through `ST06-PH31-WP01`)
- **Database Migration Baseline:** `src/db/migrations/0000_stale_jamie_braddock.sql`
- **Lockfile:** `pnpm-lock.yaml` (`pnpm@12.26.0`, Node `24`)

## Feature Flag & Surface Posture
- **Enabled in RC1:** Public Bangla/English UI, Message Check, URL Check, Evidence Fusion & Verdict Engine, Scam Reporting, Feedback & Corrections, Awareness Centre, User Dashboard, Admin Moderation & Audit Workspace.
- **Disabled by Design in RC1:** File/screenshot uploads (`FILE_UPLOAD_SECURITY_REVIEW.md`).
- **External Dependencies Required for Staging/Prod:** `DEC-012` (Vercel, Neon, Upstash, Resend, Sentry), `EX-01` (Domain/Org), `EX-04` (Bangladesh Legal Review), `EX-05` (External Pentest).
