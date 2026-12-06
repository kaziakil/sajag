# Monitoring and Observability

## 1. Telemetry Scope
- **Application & API:** Request volume, HTTP 4xx/5xx error rate, API latency, DB/Redis errors, and auth failures via structured JSON logs and Sentry (`SENTRY_DSN` pending `DEC-012`).
- **Detection Pipeline:** Rule engine, ML inference availability/fallback, and `fusion-1.0.0` latency.
- **Privacy Guardrail:** Never log or send raw message text, sensitive URL parameters, OTPs/PINs, or session tokens to Sentry or analytics.
