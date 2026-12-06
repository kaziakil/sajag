# Production Deployment and Rollback Runbook — SAJAG

## 1. Controlled Deployment Sequence (Only After Owner `Gate G4`)
1. Verify `DEC-012` production secrets & Neon PITR snapshot.
2. Apply `pnpm db:migrate` via `DATABASE_URL_UNPOOLED`.
3. Trigger `.github/workflows/release.yml` (`target_environment: production`) with GitHub Environment reviewer approval.
4. Verify `/api/v1/health` (`200 OK`), `/api/v1/health/ready` (`200 OK`), `no-store` / CSP / HSTS headers, and Upstash Redis `mode: "upstash"`.

## 2. Immediate Rollback Triggers & Steps
- **Trigger Immediately If:** Critical security/PII leak, core checking failure, systemic false reassurance, or DB corruption occurs.
- **Steps:** Promote previous healthy Vercel deployment alias (`vercel rollback`), revert modified env vars, and preserve `status = 'retracted'` indicators in PostgreSQL.
