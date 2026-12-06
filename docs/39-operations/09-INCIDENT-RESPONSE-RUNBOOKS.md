# 09 — Incident Response Runbooks

- **Service Outage:** Check Vercel status & `/api/v1/status` -> check Neon/Upstash status -> rollback latest Vercel deployment if regression -> verify `/api/v1/health/ready`.
- **Poisoned / Incorrect Intelligence:** Revoke indicator immediately via `intelligence:revoke` -> verify exclusion from `/api/v1/intelligence` -> review audit log -> tighten rate limits.
- **Credential Compromise:** Rotate `BETTER_AUTH_SECRET` / DB / Redis tokens -> revoke active sessions -> audit privileged logs.
