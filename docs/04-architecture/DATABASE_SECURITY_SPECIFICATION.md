# SAJAG (সজাগ) — Database Security Specification

**Date:** 2026-12-06

---

- **Server-Only Access:** `src/db/index.ts` enforces `import "server-only"`; `DATABASE_URL` never enters client bundles.
- **Transport & Storage:** TLS enforced (`?sslmode=require`); Neon managed encryption at rest; separate Dev, Preview, and Production Neon branches/credentials.
- **SQL Injection & Least Privilege:** Drizzle parameterised queries only; separate app DB role vs migration owner role where supported.
- **Application-Layer Auth vs RLS:** Because SAJAG has zero public consumer accounts in MVP and all queries run through server-side repositories, **application-layer RBAC + repository isolation** (rather than complex PostgreSQL RLS) is recommended, with strict separation between public `verified` queries and admin queues.
