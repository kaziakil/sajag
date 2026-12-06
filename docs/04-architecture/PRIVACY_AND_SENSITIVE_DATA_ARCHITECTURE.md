# SAJAG (সজাগ) — Privacy & Sensitive-Data Flow Architecture

**Date:** 2026-12-06

---

## Sensitive-Data Flow & Redaction Diagram

```mermaid
flowchart LR
    Raw["User Input (May Contain OTP / PIN / Phone)"] --> Mask["In-Memory Redactor ([REDACTED_OTP] / [REDACTED_PHONE])"]
    Mask --> Check["Transient Analysis (Cache-Control: no-store)"]
    Check -->|Discard Raw Text| UserResp["Verdict Response to User"]
    Mask -->|Only if Explicit Consent| ModQ["scam_reports Queue (Redacted)"]
    Check -->|Aggregate Metadata Only| Metrics["analysis_metrics / Sentry (Zero Raw Input)"]
```

- **Key Guarantees:** Zero raw submission logging, zero raw text in analytics or Sentry, separate opt-in consent for reporting vs. research, and time-bounded retention per *Personal Data Protection Act, 2026 (Act No. 63 of 2026)* counsel guidance.
