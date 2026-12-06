# Architecture Decision Register (ADR Index) — SAJAG

| Decision ID | Date | Selected Approach | Rationale | Approval Status |
| :--- | :--- | :--- | :--- | :---: |
| `ADR-001` | 2026-12 | Next.js `16.5` App Router Modular Monolith (`sin1`) | Avoids microservice sprawl; keeps SSR, RSC, and API routes cohesive | **Approved** |
| `ADR-002` | 2026-12 | Neon Serverless PostgreSQL (`neon-http`) + Drizzle ORM | Prevents serverless connection-pool exhaustion; parameterized SQL | **Approved** |
| `ADR-003` | 2026-12 | Upstash Redis REST Rate Limiter (`src/server/rate-limit/limiter.ts`) | Stateless serverless-friendly REST throttling (must alert on bypass in prod) | **Approved** |
| `ADR-004` | 2026-12 | Conservative 4-Verdict Policy (`likely_scam`, `suspicious`, `no_red_flags`, `cant_tell`) | Prevents false reassurance; separates uncertainty from safety | **Approved** |
| `ADR-005` | 2026-12 | Static/Lexical URL Analysis (No Blind Server-Side Fetch) | Eliminates SSRF attack surface on main request path | **Approved** |
| `ADR-006` | 2026-12 | Synchronous Partner Sandbox API (`/api/partner/v1/*`, Webhooks Deferred) | Fits `maxDuration: 15s`; avoids premature event-queue complexity | **Approved** |
