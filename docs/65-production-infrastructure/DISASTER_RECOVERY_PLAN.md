# Disaster Recovery Plan — SAJAG

| Scenario | Impact | Recovery Procedure | Owner |
| :--- | :--- | :--- | :--- |
| **Database Outage (Neon)** | `/api/v1/health/ready` returns `503`; persistence unavailable | Verify Neon region (`sin1`) status; fail over to Neon PITR branch; verify `SELECT 1` | SRE / Owner |
| **Database Corruption / Accidental Delete** | Integrity loss on reports/intel | Freeze admin writes; restore Neon branch to pre-incident timestamp; audit `admin/audit.ts` | Owner + Security |
| **Redis Outage (Upstash)** | Rate limiter falls back to `unconfigured_bypass` | Monitor abuse spikes; rotate/re-provision Upstash REST URL; enforce Vercel edge WAF rules if needed | SRE |
| **Vercel Deployment Failure** | Broken route or 500 spike | Execute `DEPLOYMENT_ROLLBACK_RUNBOOK.md` (promote previous healthy deployment) | Release Mgr |
| **Compromised Credentials** | Unauthorized access risk | Rotate `BETTER_AUTH_SECRET`, `DATABASE_URL`, `UPSTASH_REDIS_REST_TOKEN`, `VERCEL_TOKEN`; invalidate sessions | Security / Owner |
| **ML / Threat-Intel Outage** | Reduced signal coverage | Fail safely with explicit uncertainty disclosure (`BUSINESS_CONTINUITY_PLAN.md`) | Detection Lead |
| **DNS / Domain Failure** | Public URL unreachable | Verify registrar/DNSSEC/Vercel domain bindings; restore backup DNS records | Owner |
