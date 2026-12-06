# SAJAG (সজাগ) — Architecture Decision Records (ADRs)

**Date:** 2026-12-06  
*(Proposed decisions requiring owner review remain marked `Proposed`; approved baseline choices match `DECISION_LOG.md`.)*

| ADR ID | Title | Status | Decision Summary & Alternatives | Security, Privacy, Cost & Reversal |
| :--- | :--- | :--- | :--- | :--- |
| **ADR-001** | Modular Monolith vs Microservices | **Approved (`DEC-002`)** | Start as a modular monolith in Next.js (`src/server/`). *Alt:* Microservices. | Lowest ops cost & complexity; modules can be extracted later via service interfaces. |
| **ADR-002** | Next.js App Router Full-Stack | **Approved (`DEC-002`)** | Use Next.js RSC + `/api/v1/` Route Handlers on Vercel. *Alt:* Separate SPA + Express. | `server-only` isolates secrets; SSR ensures fast LCP on mobile. |
| **ADR-003** | Neon PostgreSQL + Drizzle ORM | **Approved (`DEC-002`)** | Serverless HTTP Neon driver + Drizzle migrations. *Alt:* RDS / Prisma. | TLS enforced; low idle cost; standard SQL allows migration to any Postgres. |
| **ADR-004** | Upstash Redis for Rate Limit & Cache | **Approved (`DEC-002`)** | Serverless REST Redis for throttling & PhishTank cache. *Alt:* In-memory / ElastiCache. | Stateless across Vercel instances; never caches private analysis (`no-store`). |
| **ADR-005** | Anonymous-First + Better Auth Admin | **Proposed (`DEC-021`)** | Anonymous consumer checks; Better Auth RBAC+MFA for `/admin` (`DEC-006` spike). | Zero consumer PII; protects admin; reversible if optional accounts added in H2. |
| **ADR-006** | Detection-Service Boundaries | **Proposed (`DEC-019`)** | Separate preprocessing/redaction, rules, intel, verdict & template explanation. | Prevents LLM hallucination & raw secret leaks; easy to swap engines. |
| **ADR-007** | Python FastAPI External Inference | **Approved (`DEC-002`)** | Defer heavy Python ML (`scikit-learn`/transformers) to external FastAPI in Stage B+. | Avoids Vercel 250MB/500MB bundle limits & cold starts; zero cost in Stage A. |
| **ADR-008** | Sync vs Async Processing | **Proposed** | Sync for Stage A checks (<400ms); Vercel Cron for PhishTank refresh & 90d expiry. | Avoids premature queue infra (`Inngest`/`Trigger.dev` only if needed later). |
| **ADR-009** | Reputation-First URL Inspection | **Proposed (`DEC-019`)** | Static lexical/allowlist/cached PhishTank in MVP; live fetch only in isolated worker. | Eliminates SSRF risk in MVP; live worker can be added behind `Boundary 4`. |
| **ADR-010** | Zero-Raw-Retention Privacy Architecture | **Approved (`DEC-005`)** | Discard basic-check raw text in-memory; redact OTP/PIN before any consented report. | Minimises *Act No. 63 of 2026* exposure & breach blast radius. |
| **ADR-011** | `/api/v1/` Versioning | **Approved** | Prefix all routes with `/api/v1/`; internal services decoupled from HTTP routes. | Enables non-breaking `/api/v2/` or `/api/partner/v1/` evolution. |
| **ADR-012** | Vercel Dev / Preview / Prod Strategy | **Approved** | Separate Neon branches, Upstash instances & Vercel env vars per environment. | Prevents preview/dev tests from touching production data. |
