# SAJAG (সজাগ) — Consent & Privacy Data Model

**Date:** 2026-12-06

---

## Consent & Privacy Data-Flow Diagram

```mermaid
flowchart LR
    User["User Action"] -->|Basic Check| Transient["In-Memory Redact -> Verdict (No DB Write)"]
    User -->|Submit Report + Check Consent| C1["consent_records (purpose='moderation')"]
    User -->|Optional Unchecked Opt-In| C2["consent_records (purpose='research_training')"]
    C1 --> Rep["scam_reports (Redacted)"]
    C2 --> Res["Consented Research Export (Double-Redacted)"]
    Withdraw["Consent Withdrawal"] -->|Set withdrawn_at| Purge["Delete/Anonymise Linked Report"]
```

- **Granular Purpose Enumeration:** `moderation_review`, `research_and_model_eval`, `appeal_contact`. Consent for one purpose never authorises another (*Act No. 63 of 2026*).
