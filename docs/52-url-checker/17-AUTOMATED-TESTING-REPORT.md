# 17 — Automated Testing Report

**Work Package:** `ST06-PH18-WP01`

- `tests/unit/url-check.test.ts` — URL schema, SSRF guard, Punycode/IDN, shortener detection, sensitive param redaction, and `POST /api/v1/analyze/url`.
- `tests/unit/url-checker-form.test.tsx` — Component rendering, invalid-URL zero-fetch guard, sensitive-param alert, and `axe-core` accessibility check.
