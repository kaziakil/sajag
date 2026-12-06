# SAJAG (সজাগ) — Database Connectivity Configuration

| Field | Value |
| --- | --- |
| **Document ID** | `BE-04` |
| **Files** | `src/db/index.ts`, `drizzle.config.ts`, `.env.example` |

---

## Serverless Neon Connection

- Uses `@neondatabase/serverless` HTTP driver (`neon(DATABASE_URL)`) wrapped by `drizzle({ client: sql, schema })` inside `getDb()`, marked `"server-only"`.
- Supports `DATABASE_URL` (pooled) and `DATABASE_URL_UNPOOLED` (for `drizzle-kit migrate`), keeping credentials out of Git.
- **Current Environment Status:** `DATABASE_URL` is not provisioned in this workspace (`DEC-012`); `/api/v1/health/ready` returns `503 SERVICE_UNAVAILABLE` cleanly without leaking connection details.
