# 17 — Consolidated Deployment and Operations Plan

- **Environments:** `local` (active), `test` (active in CI/Vitest), `staging` (configured in `vercel.json` + `release.yml`, awaiting `DEC-012`), `production` (gated by owner approval + `DEC-012` + legal/pentest).
- **Operations:** Privacy-safe log redaction (`logger.ts`), SLO telemetry (`telemetry.ts`), `/api/v1/health*`, `/api/v1/status`, and 33 SRE/support/DR runbooks in `docs/39-operations/`.
