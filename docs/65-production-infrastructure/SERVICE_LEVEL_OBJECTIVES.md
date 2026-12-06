# Service Level Objectives (Proposed) — SAJAG

> [!NOTE]
> All targets below are **proposed initial SLOs** for pilot and early-growth operations. No achieved production SLA/availability percentages are claimed prior to live `DEC-012` deployment telemetry.

| SLI | Proposed Target (Pilot / RC1) | Measurement Boundary |
| :--- | :--- | :--- |
| **Platform Availability** | `99.5%` monthly (proposed) | `/api/v1/health` & `/api/v1/health/ready` |
| **Message / URL Analysis Latency (p95)** | `< 2,500 ms` (proposed) | `/api/v1/analyze/message`, `/api/v1/analyze/url` (`maxDuration: 15s`) |
| **5xx Server Error Rate** | `< 0.5%` of total requests (proposed) | Vercel & Sentry telemetry |
| **Readiness Check Recovery** | `< 5 min` alert triage (proposed) | Database connectivity (`SELECT 1`) |
