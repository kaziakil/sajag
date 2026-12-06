# SAJAG (সজাগ) — Sensitive Information Warning & Redaction

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-05` |
| **File** | `src/lib/security/pii-redactor.ts` |

---

## Warning & Redaction Boundary

- **Pre-Submit Warning (`hasLikelySensitiveSecret`):** Non-blocking warning banner alerts users when digit patterns resemble PIN/OTP/NID secrets without claiming 100% detection.
- **Reusable Redactor (`redactSensitiveTokens`):** Masks 10/13/17-digit NIDs (`[NID_REDACTED]`) and keyword-prefixed PIN/OTP digits (`[SECRET_REDACTED]`) before secondary storage/review.
- **Zero Persistence:** Raw submissions are never logged or saved to `localStorage`.
