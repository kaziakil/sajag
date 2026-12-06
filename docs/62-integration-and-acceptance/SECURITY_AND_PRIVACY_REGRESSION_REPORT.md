# Security and Privacy Regression Report

Verified across integrated suites:
- Unauthenticated `/admin` redirects to staff login; `/api/internal/ml/classify` and `/api/v1/dashboard/*` return `401` when unauthenticated.
- Cross-user IDOR blocked across history, reports, saved items, and notifications (`user-dashboard.test.ts`).
- SSRF guard blocks `127.0.0.1`, `10.0.0.1`, `169.254.169.254`, `javascript:` with zero outbound `fetch` calls (`url-check.test.ts`, `unified-fusion.test.ts`).
- `next.config.ts` enforces CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, and `no-store`.
