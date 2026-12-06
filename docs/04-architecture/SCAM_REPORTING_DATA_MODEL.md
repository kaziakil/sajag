# SAJAG (সজাগ) — Scam Reporting & Threat Intelligence ER Model

**Date:** 2026-12-06

---

```mermaid
erDiagram
    CONSENT_RECORDS ||--o{ SCAM_REPORTS : authorises
    SCAM_REPORTS ||--o{ SCAM_REPORTS : duplicate_of
    INTEL_SOURCES ||--o{ THREAT_INDICATORS : supplies
    SCAM_REPORTS {
        uuid id PK
        text category
        text redacted_content
        text extracted_url
        text status
        uuid duplicate_of_id FK
        uuid consent_id FK
        timestamptz created_at
    }
    THREAT_INDICATORS {
        uuid id PK
        text indicator_type
        text normalised_value
        text status
        uuid source_id FK
        timestamptz expires_at
    }
```

- **Isolation:** `scam_reports` (Confidential, PII-redacted) has **no** public exposure and **no** direct foreign key from public queries. Only human-moderated items become `verified` rows in `threat_indicators`.
