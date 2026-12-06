# SAJAG (সজাগ) — Module Responsibility & Dependency Map

**Date:** 2026-12-06  
**Dependency Rule:** Strict acyclic downward flow: `app/ → features/ → server/services/ → server/repositories/ → db/`. Never import `server/` or `db/` into client components.

| Module | Purpose & Ownership | Inputs / Outputs | Dependencies | Testing Boundary |
| :--- | :--- | :--- | :--- | :--- |
| **1. Application Shell** | Layouts, Bangla/EN routing, error/loading boundaries | HTTP requests → RSC HTML | `config/env`, `components/` | Playwright + `axe-core` |
| **2. Analysis** | Orchestrates message & URL checks, rate limits, `no-store` | Raw text/URL → `AnalysisResult` | `Validation`, `Detection`, `Explanation`, `Redis` | Vitest integration |
| **3. Detection** | Stage A rules, BD allowlists, cached intel (+ Stage B ML) | Redacted features → `DetectionSignal[]` | `ThreatIntel`, `config` | Vitest unit + adversarial |
| **4. Explanation** | Maps `reason_code`s to Bangla/EN templates & actions | `Verdict` + signals → User copy | `lib/constants` | Vitest snapshot/unit |
| **5. Reporting** | Consent-gated report intake, redaction, `user_reported` queue | Report DTO → `report_id` | `Redactor`, `db` | Vitest + `TEST-SEC-03` |
| **6. Threat Intel** | Indicator lifecycle, freshness, expiration, verified search | Query / Indicator → `ThreatIndicator` | `db` | Vitest + `TEST-SEC-04` |
| **7. Moderation** | Admin queue triage, approve/reject/dispute/expire + audit | Admin action → State transition + audit | `Auth`, `ThreatIntel`, `db` | Vitest + RBAC tests |
| **8. Awareness** | Static/MDX scam guides & official helpline directory | Route slug → Guide content | None | Playwright smoke |
| **9. Auth & RBAC** | Better Auth sessions, mandatory MFA & role guards (`admin`/`mod`) | Cookie/Token → `SessionContext` | `db`, `Resend` | `TEST-SEC-05` |
| **10. Observability** | PII-scrubbed Sentry, structured logs, anonymous analytics | Safe metadata → Telemetry | `Sentry`, `Analytics` | Log-leak unit tests |
