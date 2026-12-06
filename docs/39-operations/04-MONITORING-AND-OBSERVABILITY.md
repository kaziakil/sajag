# 04 — Monitoring and Observability

- **Application & API:** `src/server/operations/telemetry.ts` tracks `totalRequests`, `failedRequests`, `analysisCompleted`, `analysisFailed`, `mlFallbacks`, `p95LatencyMs`, and verdict distribution; paired with Vercel logs and Sentry (`SENTRY_DSN` pending `DEC-012`).
- **Infrastructure:** `/api/v1/health/ready` & `/api/v1/status` monitor DB/Redis/Auth readiness; Neon & Upstash provider dashboards track connection pool & memory usage once provisioned.
- **Pipeline Stages:** Preprocessing, rules (`rules-1.0.0`), ML fallback, intel (`intel-1.0.0`), and fusion (`fusion-1.0.0`) emit correlation-ID-linked metadata.
