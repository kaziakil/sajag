# Reliability and Performance Report — SAJAG

- **Architecture:** Single Next.js `16.5.0` modular monolith targeting Vercel `sin1` (`maxDuration: 15s`), Neon PostgreSQL (`neon-http`), and Upstash Redis REST rate limiting.
- **Health & Readiness:** `/api/v1/health` (liveness) and `/api/v1/health/ready` (`SELECT 1` readiness) verified in unit tests (`operations-observability.test.ts`).
- **Fail-Safe Guard:** Component failures (DB unreachable, ML disabled) degrade cleanly without fabricating verdicts or fake submission confirmations.
- **External Blocker (`DEC-012`):** Live concurrent load testing, Upstash Redis throttling verification, and Sentry alert routing require `DEC-012` staging provisioning; local tests do not claim production-scale capacity.
