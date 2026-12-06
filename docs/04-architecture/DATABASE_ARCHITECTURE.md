# SAJAG (সজাগ) — Database Architecture (Neon PostgreSQL + Drizzle ORM)

**Date:** 2026-12-06  
**Status:** Logical Design Only (No production Drizzle migrations created in this stage)

---

## 1. Entity-Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : has
    USERS ||--o{ MODERATION_ACTIONS : performs
    USERS ||--o{ AUDIT_LOGS : triggers
    SCAM_REPORTS ||--o{ MODERATION_ACTIONS : reviewed_via
    THREAT_INDICATORS ||--o{ MODERATION_ACTIONS : governed_by
    INTEL_SOURCES ||--o{ THREAT_INDICATORS : supplies
    RULESET_VERSIONS ||--o{ ANALYSIS_METRICS : tags
    MODEL_VERSIONS ||--o{ ANALYSIS_METRICS : tags
    ANALYSIS_METRICS ||--o{ USER_FEEDBACK : receives
```

## 2. Core Entities & Retention Rules

| Entity | Purpose | Sensitivity & Retention |
| :--- | :--- | :--- |
| `users` & `sessions` | Moderator/Admin RBAC + MFA (`Better Auth`) | Restricted; zero public consumer accounts in MVP |
| `analysis_metrics` | Aggregate metadata (`verdict`, `lang`, `model_version`, `latency_ms`) — **zero raw text** | Low sensitivity; 12–24 mo aggregate |
| `user_feedback` | North-star `decision_outcome` + `helpful` (linked to `analysis_metrics` ID) | Low sensitivity; anonymous |
| `scam_reports` | Consent-gated, PII-redacted submissions (`status = user_reported..closed`) | Restricted RBAC; purge raw on rejection / 90 days |
| `threat_indicators` | Normalised domains/patterns (`verified`, `disputed`, `expired`) + `expires_at` | Public read **only** when `status = verified` |
| `intel_sources` | Provenance & license metadata (`PhishTank`, `BD_ALLOWLIST`, `MODERATED`) | Internal/Public attribution |
| `moderation_actions` & `audit_logs` | Immutable record of every state transition, dispute & role change | Append-only; 2+ yr audit retention |
| `ruleset_versions` & `model_versions` | Traceability for debugging & rollback | Immutable metadata |
