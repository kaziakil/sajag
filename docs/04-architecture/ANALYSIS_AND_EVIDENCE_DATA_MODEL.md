# SAJAG (সজাগ) — Analysis & Evidence Data Model

**Date:** 2026-12-06

---

```mermaid
erDiagram
    RULESET_VERSIONS ||--o{ ANALYSIS_RECORDS : used_in
    MODEL_VERSIONS ||--o{ ANALYSIS_RECORDS : used_in
    ANALYSIS_RECORDS ||--o{ DETECTION_SIGNALS : emits
    ANALYSIS_RECORDS ||--o{ USER_FEEDBACK : receives
    ANALYSIS_RECORDS {
        uuid id PK
        text input_type
        text detected_lang
        text verdict
        integer latency_ms
        timestamptz created_at
    }
    DETECTION_SIGNALS {
        uuid id PK
        uuid analysis_id FK
        text reason_code
        text engine
        text severity
        text verification_status
    }
```

- **Zero Raw Text Rule:** `analysis_records` stores **no** raw message or raw URL strings—only non-PII execution metadata, verdict, and provenance-tagged `detection_signals`.
