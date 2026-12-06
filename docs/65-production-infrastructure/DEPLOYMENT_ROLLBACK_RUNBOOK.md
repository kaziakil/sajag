# Deployment Rollback Runbook — SAJAG

## 1. Application Rollback (Vercel)
1. Identify last known healthy production deployment in Vercel Dashboard or CLI.
2. Execute instant alias promotion (`vercel rollback` / Promote previous deployment).
3. Verify `/api/v1/health` (`200 OK`) and `/api/v1/health/ready` (`200 OK`).

## 2. Environment Variable & Feature-Flag Rollback
- Revert modified Vercel environment variables for Production only; trigger redeploy so `next build` / runtime picks up restored config.
- Disable affected experimental or external reputation integrations without rolling back safe security patches.

## 3. Database Compatibility During Rollback
- Because SAJAG follows expand-and-contract migrations (`DATABASE_DEPLOYMENT_AND_MIGRATION_RUNBOOK.md`), rolling back application code one release must remain compatible with additive schema changes.
- **Critical Rule:** A rollback must **never** reactivate retracted threat-intelligence indicators (`status = 'retracted'` in PostgreSQL remains authoritative).
