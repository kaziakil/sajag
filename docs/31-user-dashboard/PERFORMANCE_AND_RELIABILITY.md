# Performance and Reliability

## 1. Server Component Architecture
All 10 `/dashboard/*` pages are Next.js Server Components that fetch user-scoped data on the server via `src/server/dashboard/service.ts` before hydrating lightweight interactive client views, avoiding client-side waterfall fetches.

## 2. Bounded In-Memory Store Fallback
While `DEC-012` (live PostgreSQL provisioning) remains pending, `src/server/dashboard/service.ts` operates cleanly with deterministic in-memory state and zero crashes when database environment variables are absent.
