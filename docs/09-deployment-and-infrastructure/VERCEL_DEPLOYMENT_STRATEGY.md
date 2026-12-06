# SAJAG (সজাগ) — Vercel Deployment & Infrastructure Strategy

This document defines how SAJAG will be configured, deployed, and operated on Vercel across environments.

---

## 1. Environment Strategy

SAJAG will maintain three strictly isolated environments:

| Environment | Git Trigger | Purpose | Database / Redis |
| :--- | :--- | :--- | :--- |
| **Development** | Local machine (`localhost`) | Local feature development and testing | Local/Dev Neon branch + Dev Upstash instance |
| **Preview** | Pull Requests & feature branches | Automated QA, Lighthouse CI, stakeholder review | Isolated Neon preview branch + Preview Upstash instance |
| **Production** | Protected `main` branch (post-Gate G5) | Live public traffic | Production Neon PostgreSQL + Production Upstash Redis |

- Environment variables (`DATABASE_URL`, `UPSTASH_REDIS_REST_*`, `BETTER_AUTH_SECRET`, `SENTRY_DSN`, etc.) must be scoped separately per environment in Vercel.
- Production secrets must never be used in Development or Preview.

---

## 2. CI/CD Pipeline (GitHub + GitHub Actions + Vercel)

Before merging any PR into `main`, GitHub Actions will enforce:
1. TypeScript type-checking (`tsc --noEmit`)
2. Linting & formatting checks
3. Zod/schema validation & Vitest unit/integration tests
4. Playwright E2E & axe-core accessibility tests (on Preview builds)
5. Lighthouse CI budget checks

Vercel handles automatic Preview deployments on PRs and Production deployments on `main` (with Production promotion gated by owner approval for major releases).

---

## 3. Database Migration Safety (Neon + Drizzle)

- All schema changes must be generated as version-controlled Drizzle SQL migrations.
- Migrations must be reviewed before merge; destructive operations (dropping columns/tables) require explicit backup/rollback verification.
- Preview deployments should run migrations against isolated Neon branches rather than Production.

---

## 4. Region & Latency Alignment

- Target users are primarily in **Bangladesh**.
- Vercel Serverless Functions and Neon PostgreSQL should be co-located in the closest mutually supported region (e.g., Singapore `sin1` / `ap-southeast-1` or Mumbai `bom1` / `ap-south-1`) to minimise round-trip database latency. *(Exact pairing to be confirmed in DEC-011 during Stage 2/3.)*

---

## 5. External Compute Boundaries

- **Heavy ML Inference (Python / FastAPI / Transformers):** Hosted on an external managed container service (to be selected in DEC-008) rather than inside Vercel Functions, avoiding bundle-size and execution-timeout limits.
- **Isolated URL Inspection:** Executed in a network-isolated environment with no access to internal VPC/databases or cloud metadata endpoints.

---

## 6. Rollback & Recovery

- **Application Rollback:** Instant rollback to the previous immutable Vercel Production deployment via Vercel Dashboard or CLI.
- **Database Recovery:** Neon point-in-time recovery (PITR) and pre-migration snapshots for Production.
- **Kill Switches:** Feature flags / rate-limit controls via Upstash Redis to gracefully disable URL inspection or ML enrichment without taking down deterministic checking.

---

## 7. Current Prerequisites (Not Yet Provisioned)

The following must be provisioned before Stage 4 deployment:
1. GitHub remote repository under `kaziakil`
2. Vercel project linked to GitHub repository (and optional local `vercel` CLI installation)
3. Neon PostgreSQL project & Upstash Redis databases
4. Sentry project (and Resend domain verification when email is enabled)
