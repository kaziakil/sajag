# SAJAG (সজাগ) — Database & Infrastructure Security

**Date:** 2026-12-06

---

- **Neon PostgreSQL:** TLS required (`?sslmode=require`), parameterised Drizzle queries only, `import "server-only"`, separate Dev/Preview/Prod Neon branches, and PITR backups (verify Launch/Scale PITR window before Gate C).
- **Upstash Redis:** TLS REST endpoint + bearer token, strict TTLs on all keys, zero private analysis results cached, and fail-safe degradation if Redis is unreachable.
- **Vercel Deployment:** Isolated Dev/Preview/Prod environment variables, protected `main` branch, Production promotion gated by owner approval (`Gate G5`), and instant rollback to immutable builds.
