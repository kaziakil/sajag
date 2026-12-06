# SAJAG (সজাগ) — Redaction Engine Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-07` |

---

## Deterministic Redaction

Replaces matched secrets with typed placeholders (`[REDACTED_OTP]`, `[REDACTED_PIN]`, `[REDACTED_PASSWORD]`, `[REDACTED_NID]`, `[REDACTED_PHONE]`, `[REDACTED_EMAIL]`), returning `redactedText`, `redactedCount`, and `categories` without logging raw values.
