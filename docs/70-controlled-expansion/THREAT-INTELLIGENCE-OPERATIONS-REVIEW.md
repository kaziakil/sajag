# Threat Intelligence Operations Review — SAJAG

- **Verified Controls (`threat-intelligence.test.ts`):** Provenance tracking, expiration/revocation (`retracted`), correction workflow (`/intelligence/correction`), and RBAC gate (`indicators:publish` restricted to `admin`).
- **Coordinated Abuse Guardrail:** Similar reports from multiple participants never auto-promote an indicator without human verification.
- **Live Gap (`DEC-012`):** Live indicator throughput and external feed latency remain unmeasured until `DEC-012` staging.
