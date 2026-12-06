# Vercel Deployment Compatibility

## Serverless Readiness
- All API routes (`/api/v1/analyze/message`, `/api/v1/analyze/url`, `/api/v1/analysis/[id]/status`, `/api/v1/results/[id]`) export `dynamic = "force-dynamic"` and run in the Node.js runtime (`node:crypto` `randomUUID()`).
- Zero filesystem state, zero long-lived in-memory workers, and zero background daemons are required.
- `next build` (Turbopack) compiles all routes cleanly with zero TypeScript or bundler errors.

## Environment Variables Required for Full Production Persistence
- `DATABASE_URL` (Neon PostgreSQL) for persisting and reading `analysis_records`.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for distributed serverless rate limiting (`DEC-012`).
