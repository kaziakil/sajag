# Infrastructure Audit (ST06-PH01-WP01)

| Component | Provider | Environment | Status | Security Controls | Risks / Notes |
|---|---|---|---|---|---|
| **Web & API Compute** | Vercel (Next.js 16.5.0) | Staging / Prod | `vercel.json` configured (`sin1`) | Security headers, `no-store` APIs, `maxDuration: 15` | Live Vercel project link pending (`DEC-012`) |
| **Relational DB** | Neon PostgreSQL + Drizzle | Staging / Prod | Schema & `drizzle.config.ts` ready | Parameterised queries, TLS (`sslmode=require`) | `DATABASE_URL` pending provisioning (`DEC-012`) |
| **Cache & Rate Limit** | Upstash Redis | Staging / Prod | Env schema ready | Token auth, TLS, short TTLs | `UPSTASH_REDIS_*` pending (`DEC-012`) |
| **Auth** | Better Auth | Staging / Prod | `/api/auth/[...all]` integrated | Secure cookies, RBAC, `mfaVerified` | `BETTER_AUTH_SECRET` pending (`DEC-012`) |
| **CI/CD** | GitHub Actions | Repo | `.github/workflows/ci.yml` & `release.yml` | Frozen lockfile, audit, typecheck, tests, build | Remote GitHub repo push pending |
| **Android Build** | Expo / EAS (`eas.json`) | Internal / Prod | `app.config.ts` & `eas.json` ready | Keystore tokens, minimal permissions | EAS / Android SDK build pending |
