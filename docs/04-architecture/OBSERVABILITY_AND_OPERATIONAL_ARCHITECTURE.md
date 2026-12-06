# SAJAG (সজাগ) — Observability & Operational Architecture

**Date:** 2026-12-06

---

- **Structured Logging & Correlation:** Every `/api/v1/` request generates a `correlation_id`; structured JSON logs record `endpoint`, `status`, `latency_ms`, `verdict`, and `model_version`—**never** raw message text, URLs with tokens, OTPs, or PINs.
- **Error Monitoring (Sentry):** Configured with strict `beforeSend` PII scrubbing; captures stack traces and digests only for `5xx` / unexpected failures.
- **Health & Alerts:** `/api/v1/health` monitors service readiness; alerts trigger on elevated `5xx` rates, Redis rate-limit spikes, or external intel feed staleness (>24h).
- **Analytics:** Privacy-reviewed aggregate events (`ANALYTICS_EVENT_SPECIFICATION.md`) supporting the North-Star decision-change metric.
