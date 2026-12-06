# Production Readiness Checklist

| Category | Ready / Verified in Repo | Pending External Provisioning / Approval |
|---|---|---|
| **Infrastructure** | `vercel.json` (`sin1`), `.env.example`, `/api/v1/health*`, `/api/v1/status` | Link Vercel project, Neon PostgreSQL, Upstash Redis, domain DNS (`DEC-012`) |
| **Security** | `next.config.ts` headers, RBAC, IDOR, SSRF, `pnpm audit` (`0` CVEs) | `BETTER_AUTH_SECRET`, Upstash rate limits, external pentest |
| **Application & QA** | `100/100` web Vitest, `5/5` Android Vitest, `12/12` Playwright+`axe-core` | Live staging smoke test, EAS Android `.apk` & physical device QA |
| **Operations & Gov** | `ci.yml`, `release.yml`, IR plan, backup-restore test | Sentry DSN, Neon PITR config, Bangladesh counsel sign-off, owner approval |
