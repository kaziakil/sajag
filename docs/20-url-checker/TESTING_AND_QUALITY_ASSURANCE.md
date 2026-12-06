# SAJAG (সজাগ) — Testing & Quality Assurance

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-15` |
| **Tests** | `tests/unit/url-check.test.ts`, `tests/e2e/smoke.spec.ts` |

---

## Observed Test Results (`2026-12-06`)

- **`tests/unit/url-check.test.ts`:** Verified HTTPS/HTTP validation, SSRF/unsafe-scheme rejection (`javascript:`, `127.0.0.1`, `10.0.0.1`, `169.254.169.254`), Punycode/shortener/redirect/fragment extraction, sensitive param redaction, zero `fetch()` calls, and `POST /api/v1/analyze/url` (`400` & `501`).
- **Playwright E2E (`tests/e2e/smoke.spec.ts`):** Verified `/check/url` sensitive param warning, honest `501` pending-engine UI, and `0` `axe-core` WCAG 2.2 AA violations.
