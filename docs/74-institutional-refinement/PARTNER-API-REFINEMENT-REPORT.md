# Partner API Refinement Report — SAJAG

- **Current Implemented State (`src/app/api/partner/v1/*`):** Versioned `/api/partner/v1` namespace, `Cache-Control: no-store`, SHA-256 `Bearer` auth, `Idempotency-Key`, quota enforcement (`429`), and safe error envelopes (`400`/`401`/`403`/`404`/`415`/`429`).
- **Required Refinements Before Multi-Partner Production:**
  1. Persist partner credentials and usage counters in Neon PostgreSQL + Upstash Redis (replacing in-memory `Map` in `partner-sandbox.ts`).
  2. Add structured partner request correlation IDs to audit logs (`src/server/admin/audit.ts`).
  3. Preserve 100% backward compatibility on public `/api/v1/*` routes.
