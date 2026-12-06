# SAJAG (সজাগ) — Detection Pipeline Architecture

**Date:** 2026-12-06  
**Architecture Style:** Modular monolith in Next.js App Router, with optional external Python/FastAPI service for heavy ML and SSRF-isolated URL inspection.

---

## 1. End-to-End 8-Stage Detection Pipeline

```mermaid
flowchart LR
    U["User Input (Text / URL)"] --> S1["1. Input Validation (Zod + Rate Limit)"]
    S1 --> S2["2. Normalisation & Extraction (NFC, Script, URLs)"]
    S2 --> S3["3. Privacy & PII Redaction (Strip OTP/PIN/Phone)"]
    S3 --> S4["4. Feature Extraction"]
    S4 --> S5A["5a. Deterministic Rules"]
    S4 --> S5B["5b. Threat Intel & Allowlists"]
    S4 --> S5C["5c. Baseline ML (Stage B+)"]
    S5A --> S6["6. Evidence Aggregation Engine"]
    S5B --> S6
    S5C --> S6
    S6 --> S7["7. Four-Verdict Policy Engine"]
    S7 --> S8["8. Reason-Code Explanation & Action Card"]
```

---

## 2. Message Analysis Request Sequence

```mermaid
sequenceDiagram
    participant User
    participant NextAPI as "Next.js /api/v1/analyze"
    participant Redis as "Upstash Redis (Rate Limit)"
    participant Guard as "Normaliser & PII Redactor"
    participant Engines as "Rules + Intel (+ Optional ML)"
    participant Agg as "Evidence & Verdict Engine"

    User->>NextAPI: POST message/URL (no login)
    NextAPI->>Redis: Check IP/session rate limit
    Redis-->>NextAPI: Allowed
    NextAPI->>Guard: Validate Zod schema, NFC normalise, redact OTP/PIN
    Guard->>Engines: Pass redacted features (never log raw input)
    Engines-->>Agg: Return structured signals & provenance
    Agg-->>NextAPI: Verdict (1 of 4) + Reason Codes + Limitations
    NextAPI-->>User: 200 OK (Cache-Control: no-store)
```

---

## 3. Component Responsibility & Security Boundaries

| Component | Responsibility | Security / Privacy Boundary |
| :--- | :--- | :--- |
| **Input & Rate Limit** | Zod validation, payload cap (e.g., 2,000 chars), Upstash Redis throttling | Rejects oversized/malformed payloads; never logs raw body |
| **Normaliser & Redactor** | Unicode `NFC`, Banglish token normalisation, regex OTP/PIN/account redaction | Runs in-memory before any external call or consented storage |
| **Detection Engines** | Return structured `Signal[]` (never raw verdicts) | Untrusted text is **data only**, never executed as instructions |
| **Evidence & Verdict Engine** | Combines provenance, freshness & conflicts into 1 of 4 verdicts | Never returns `"Safe"`; routes low-evidence inputs to `Can't tell` |
| **External Worker (Optional)** | Python/FastAPI ML + SSRF-isolated URL inspection | Isolated network; zero access to Neon DB or Vercel secrets |
