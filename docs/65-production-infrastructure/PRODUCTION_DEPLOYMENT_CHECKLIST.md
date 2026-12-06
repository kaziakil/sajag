# Production Deployment Checklist — SAJAG (`v1.0.0-rc.1`)

> [!CAUTION]
> **Owner Approval Gate (`Gate G4`):** Do NOT execute production deployment without explicit project owner approval and completion of all blockers below.

1. **External Pre-Requisites:**
   - [ ] `DEC-012`: Neon PostgreSQL (`sin1`), Upstash Redis (`sin1`), Vercel Production (`sin1`), Sentry, Resend provisioned with isolated production secrets.
   - [ ] `EX-01`: Official domain & DNSSEC/TLS configured.
   - [ ] `EX-04`: Bangladesh legal counsel sign-off completed.
   - [ ] `EX-05`: External penetration test completed on staging and any High/Critical findings remediated.
2. **Pre-Deploy Database & Backup:**
   - [ ] Create Neon pre-migration snapshot/branch.
   - [ ] Apply `pnpm db:migrate` using `DATABASE_URL_UNPOOLED`.
3. **Controlled Release Execution:**
   - [ ] Trigger `.github/workflows/release.yml` with `target_environment: production` and obtain GitHub Environment reviewer approval.
4. **Post-Deploy Verification:**
   - [ ] Verify `/api/v1/health` (`200 OK`) and `/api/v1/health/ready` (`200 OK`, `database: "reachable"`).
   - [ ] Verify `Cache-Control: no-store` on `/api/v1/*` and CSP/HSTS headers.
   - [ ] Confirm Sentry error intake and Upstash rate limiting active.
