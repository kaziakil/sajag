# SAJAG (সজাগ) — Updated Entity-Relationship Diagram

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-02` |

---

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
    SCAM_REPORTS ||--o| SCAM_REPORTS : duplicate_of
    INTEL_SOURCES ||--o{ THREAT_INDICATORS : provides
```
