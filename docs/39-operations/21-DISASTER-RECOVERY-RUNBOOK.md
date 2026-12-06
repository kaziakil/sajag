# 21 — Disaster Recovery Runbook

- **DB Corruption / Accidental Deletion:** Freeze writes -> restore Neon PITR branch -> verify schema & audit logs -> reconcile pending deletions -> smoke test `/api/v1/health/ready`.
- **Vercel / Provider Outage:** Verify provider status -> communicate via approved status channels -> fail over / redeploy from `main` once restored.
