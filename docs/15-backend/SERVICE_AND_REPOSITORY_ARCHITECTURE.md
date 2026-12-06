# SAJAG (সজাগ) — Service & Repository Architecture

| Field | Value |
| --- | --- |
| **Document ID** | `BE-08` |
| **Files** | `src/server/services/health.ts`, `src/server/repositories/indicators.ts` |

---

## Boundaries

- **Services (`src/server/services/`):** Pure business/operational logic returning typed objects without Next.js HTTP coupling.
- **Repositories (`src/server/repositories/`):** Encapsulate parameterised Drizzle ORM queries (`countVerifiedIndicators`), marked `"server-only"`.
