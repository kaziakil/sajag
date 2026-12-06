# 15 — Logging and Monitoring Foundation

**Work Package:** `ST06-PH14-WP01`

---

## 1. Structured Logging ([src/server/logging/logger.ts](../../src/server/logging/logger.ts))

- Emits structured log events (`logEvent(level, message, metadata)`) with route, environment, and operational context.
- Avoids logging raw suspicious message bodies, full URLs with sensitive query parameters, OTPs, PINs, passwords, or auth tokens.

---

## 2. Monitoring Integration Points

- `SENTRY_DSN` is declared in `.env.example` and validated as an optional URL in `src/config/env.ts`.
- `/api/v1/health` and `/api/v1/health/ready` provide liveness and dependency-checked readiness probes for external uptime monitors.
