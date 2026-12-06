# SAJAG (সজাগ) — Deployment & Infrastructure Architecture

**Date:** 2026-12-06

---

## Deployment Architecture Diagram

```mermaid
flowchart TB
    GH["GitHub (main / PRs) + GitHub Actions CI"] -->|Auto Preview / Gated Prod| Vercel["Vercel (Next.js App Router, Sin1/Bom1 Region)"]
    Vercel -->|Pooled Serverless SQL (TLS)| Neon["Neon PostgreSQL (Dev / Preview / Prod Branches)"]
    Vercel -->|REST Rate Limit & Safe Cache| Upstash["Upstash Redis"]
    Vercel -.->|Stage B+ / Isolated URL| FastAPI["External Python FastAPI Container (Cloud Run / Fly.io)"]
    Vercel -->|PII-Scrubbed Errors| Sentry["Sentry"]
```

- **Environment Separation:** Strict isolation of secrets and Neon/Upstash instances across `Development`, `Preview`, and `Production`.
- **No Unnecessary Infra in MVP:** No Vercel Blob/R2 object storage or dedicated background queue until reporting volume or Stage B/C workloads justify them.
