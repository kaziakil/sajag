# SAJAG (সজাগ) — Public Navigation Test Report

| Field | Value |
| --- | --- |
| **Document ID** | `PUB-APP-11` |

---

## Observed Test Results (`2026-12-06`)

- **`pnpm typecheck`:** Passed (`0` errors).
- **`pnpm lint`:** Passed (`0` errors, `0` warnings).
- **`pnpm test` (`vitest run`):** Passed (`5` files, `14/14` tests in `1.29s`).
- **`pnpm build`:** Passed (`13` routes).
- **`pnpm exec playwright test --reporter=list`:** Passed (`8/8` tests in `8.5s`), verifying homepage render, Bangla→English switching, `/check/message`, `/check/url`, `/report`, `/learn`, `/about`, `/privacy`, `360×800` drawer open/`Esc` close + zero overflow, `/api/v1/health`, and `404` `not-found`.
