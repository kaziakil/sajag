# SAJAG (সজাগ) — AI/ML Detection Architecture Overview

**Date:** 2026-12-06  
**Principles:** Hybrid detection, evidence before confidence, explainability, comfort with `"Can't tell"`, and Bangladesh-first local context.

---

## 12-Stage Detection Flowchart & Component Diagram

```mermaid
flowchart TB
    In["User Input (Text / URL)"] --> S1["1. Input Validation (Zod + Rate Limit)"]
    S1 --> S2["2. Privacy Preprocessing (OTP/PIN/Phone Redaction)"]
    S2 --> S3["3. Normalisation (NFC, Whitespace, URL Canonical)"]
    S3 --> S4["4. Language & Script ID (bn / banglish / en / mixed)"]
    S4 --> S5["5. Feature Extraction (Tokens, Entities, URL Parts)"]
    S5 --> S6["6. Deterministic Rules Engine"]
    S5 --> S7["7. ML Classifier (Stage B+: TF-IDF / Stage C: MIT Transformer)"]
    S5 --> S8["8. Threat Intel & BD Allowlist Lookup"]
    S6 --> S9["9. Evidence Aggregation (Provenance + Freshness + Conflicts)"]
    S7 --> S9
    S8 --> S9
    S9 --> S10["10. Four-Verdict Policy Engine (No 'Safe')"]
    S10 --> S11["11. Template Explanation & Action Guidance"]
    S11 --> S12["12. Non-PII Audit & Version Logging"]
```
