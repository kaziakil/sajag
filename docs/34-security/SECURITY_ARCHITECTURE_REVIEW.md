# Security Architecture Review (ST05-PH20-WP01)

## 1. Scope & Architecture Overview
SAJAG comprises:
- **Public Web & API Tier (Next.js 16.5.0 App Router):** Public checking (`/check/message`, `/check/url`), results (`/results/[id]`), reporting (`/report`), threat intelligence (`/intelligence/*`), awareness (`/learn/*`), authenticated user dashboard (`/dashboard/*`), and staff moderation workspace (`/admin/*`).
- **Detection & Intelligence Pipeline:** Preprocessing + PII redaction (`src/lib/security/pii-redactor.ts`), rule engine, fail-safe ML registry, verified intelligence (`intel-1.0.0`), and unified fusion (`fusion-1.0.0`).
- **Android Companion (`android-app/`):** Expo React Native client with `ACTION_SEND`/`ACTION_SEND_MULTIPLE` Share-to-Check, `expo-secure-store`, and HTTPS-only `SajagApiClient`.

## 2. Implemented vs Pending Controls
- **Implemented:** Server-side RBAC & separation of duties, strict `ownerUserId` IDOR checks, SSRF & private-IP URL blocking, `Cache-Control: no-store` on API/private routes, HTTP security headers in `next.config.ts` (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `Content-Security-Policy`), and Android `blockedPermissions`.
- **Pending Provisioning (`DEC-012`):** Live Neon PostgreSQL, Upstash Redis rate-limiting backend, `BETTER_AUTH_SECRET`, transactional email SMTP, and Firebase `google-services.json`.
