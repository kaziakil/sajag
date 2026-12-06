# Test Environment Configuration

## 1. Local & CI Automated Test Environment
- **Runtime:** Node.js `v24` / `pnpm@12.26.0`, Next.js `16.5.0`, Vitest `4.1.12`, Playwright `1.65.2`.
- **Test Data Policy:** Synthetic Bangla, Banglish, English, and mixed-script fixtures only; zero real OTPs, PINs, financial accounts, or private user conversations.
- **Isolation:** In-memory service stores and mocked `fetch` boundaries prevent automated tests from mutating production databases or sending live notifications.
- **Secrets:** Zero production secrets in test logs or client bundles.
