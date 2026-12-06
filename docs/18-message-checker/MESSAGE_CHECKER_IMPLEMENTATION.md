# SAJAG (সজাগ) — Message Checker Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-01` |
| **Work Package** | `ST05-PH04-WP01` (Prompt 27) |
| **Route** | `/check/message` (`src/app/check/message/page.tsx`) |

---

## Implementation Summary

Implemented `/check/message` (`MessageCheckerForm`, `submitMessageCheck`, `POST /api/v1/analyze/message`, and `pii-redactor.ts`). The workflow validates Bangla, Banglish, English, and mixed-script inputs on both client and server, warns on likely PIN/OTP/NID secrets, enforces rate limits, logs zero raw message text, and returns an honest `501 DETECTION_ENGINE_PENDING` status until the Stage 5 detection engine is connected.
