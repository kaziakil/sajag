# SAJAG (সজাগ) — Logical Relational Database Schema

**Date:** 2026-12-06  
**Conventions:** `UUID` primary keys (`gen_random_uuid()`), `TIMESTAMPTZ` in canonical UTC, constrained text/enums, normalised relational tables (minimal `JSONB`).

---

## 1. Complete Logical ER Diagram

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : assigned
    ROLES ||--o{ USER_ROLES : grants
    USERS ||--o{ MODERATION_ACTIONS : executes
    USERS ||--o{ AUDIT_LOGS : triggers
    RULESET_VERSIONS ||--o{ ANALYSIS_RECORDS : versioned_by
    MODEL_VERSIONS ||--o{ ANALYSIS_RECORDS : versioned_by
    ANALYSIS_RECORDS ||--o{ DETECTION_SIGNALS : produces
    ANALYSIS_RECORDS ||--o{ USER_FEEDBACK : collects
    CONSENT_RECORDS ||--o{ SCAM_REPORTS : authorises
    SCAM_REPORTS ||--o{ MODERATION_ACTIONS : triaged_via
    INTEL_SOURCES ||--o{ THREAT_INDICATORS : provides
    THREAT_INDICATORS ||--o{ MODERATION_ACTIONS : governed_via
```

## 2. Core Table Summary (14 Logical Tables)

| Table | PK | Key Attributes & Constraints | Retention |
| :--- | :--- | :--- | :--- |
| `users`, `roles`, `user_roles` | `UUID` | `email` (unique), `role_key` (`super_admin`\|`moderator`\|`intel_reviewer`\|`read_only_auditor`), `mfa_enabled` | Active + 90d post-offboard |
| `analysis_records` | `UUID` | `input_type` (`message`\|`url`), `detected_lang`, `verdict` (4-state check), `latency_ms`, `ruleset_version_id`, `model_version_id` | 12–24 mo metadata |
| `detection_signals` | `UUID` | `analysis_id` FK, `reason_code`, `engine`, `severity`, `verification_status` | Matches `analysis_records` |
| `user_feedback` | `UUID` | `analysis_id` FK, `decision_outcome` (`changed`\|`confirmed`\|`unsure`), `helpful` (`bool`), `redacted_note` (`<=300`) | 24 mo aggregate |
| `consent_records` | `UUID` | `subject_ref` (pseudonymous hash), `purpose`, `policy_version`, `granted`, `granted_at`, `withdrawn_at` | Legal audit window |
| `scam_reports` | `UUID` | `category`, `redacted_content`, `extracted_url`, `status` (`user_reported`..`closed`), `duplicate_of_id` self-FK, `consent_id` FK | Purge rejected / 90d |
| `intel_sources` | `UUID` | `name` (unique), `source_type`, `license_type`, `commercial_allowed` (`bool`), `reliability_tier` | Permanent |
| `threat_indicators` | `UUID` | `indicator_type` (`url`\|`domain`\|`pattern`\|`phone_h2`), `normalised_value`, `status` (`user_reported`..`removed`), `expires_at` | Active + 90d expiry |
| `moderation_actions` | `UUID` | `target_type`, `target_id`, `actor_id` FK, `from_state`, `to_state`, `reason`, `created_at` | Immutable (2+ yr) |
| `ruleset_versions`, `model_versions` | `UUID` | `version_tag` (unique), `status`, `eval_summary` (`JSONB`) | Immutable |
| `audit_logs` | `UUID` | `actor_id`, `action`, `resource_type`, `resource_id`, `correlation_id`, `created_at` | Immutable (2+ yr) |
| `analytics_events` | `UUID` | `event_name`, `properties` (`JSONB` — zero PII), `created_at` | 12 mo |
