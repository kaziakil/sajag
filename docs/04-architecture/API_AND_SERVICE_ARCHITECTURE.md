# SAJAG (সজাগ) — API & Internal Service Architecture

**Date:** 2026-12-06

---

## 1. Layered Request Flow
`Route Handler (/api/v1/*)` → `Zod Boundary Validation` → `Upstash Rate Limiter` (or `Better Auth RBAC+MFA` for `/admin/*`) → `TypeScript Service Layer` → `Drizzle Repositories` / `External Integration Adapters`.

## 2. API Surface Separation
1. **Public Consumer APIs (`/api/v1/analyze/message`, `/analyze/url`, `/feedback`, `/reports`, `/health`, optional `/intelligence`):** Anonymous, rate-limited, `Cache-Control: no-store` on analysis.
2. **Internal Service Interfaces (`src/server/services/`):** Never exposed over HTTP; protected via `import "server-only"`.
3. **Administrative APIs (`/api/v1/admin/moderation/*`):** Better Auth session + mandatory MFA + role check + audit log.
4. **Future Institutional APIs (Horizon 3):** Separate `/api/partner/v1/` namespace with API-key/mTLS auth & SLA—**not built in MVP**.
