# 16 — URL Security Testing

**Work Package:** `ST06-PH18-WP01`

`tests/unit/url-check.test.ts` and `tests/unit/url-checker-form.test.tsx` verify:
- SSRF guard blocking `127.0.0.1`, `10.0.0.1`, `169.254.169.254`, `javascript:`
- Zero `fetch` calls during `preprocessUrl()` and invalid UI submission
- Sensitive query-parameter redaction (`token`, `otp`, `email`)
