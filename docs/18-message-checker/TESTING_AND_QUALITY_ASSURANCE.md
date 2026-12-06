# SAJAG (সজাগ) — Testing & Quality Assurance

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-12` |

---

## Observed Test Results (`2026-12-06`)

- **`tests/unit/message-check.test.ts`:** Verified Bangla/Banglish/English/mixed/emoji/URL validation, whitespace rejection, `hasLikelySensitiveSecret`, `redactSensitiveTokens`, and `POST /api/v1/analyze/message` (`400` validation & `501 DETECTION_ENGINE_PENDING`).
- **Playwright E2E (`tests/e2e/smoke.spec.ts`):** Verified `/check/message` empty validation, PIN warning alert, honest `501` pending-engine UI, and `0` `axe-core` WCAG 2.2 AA violations.
