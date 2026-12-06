# 11 — Reliability and Performance Roadmap

- Separate SLOs by tier: Public Checking (`99.5%` -> `99.9%` at scale, `<3s` p95), Institutional API (contractual SLA only after dedicated infra), Admin & ML (graceful `Can't tell` fallback on inference timeout).
- Progressive load testing in staging before each major cohort expansion, regional resilience review, and automated error-budget release gates.
