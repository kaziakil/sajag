# Android Testing and QA Report (ST05-PH18-WP01)

## 1. Executed Automated Tests
- **Android Unit & Integration Suite (`pnpm exec vitest run --config android-app/vitest.config.ts`):** `5/5` tests passed (`android-app/tests/android-app.test.ts`), verifying:
  1. HTTPS-only remote API enforcement (`assertHttpsApiUrl`).
  2. Message length validation, private/dangerous URL blocking, and Bangla/English OTP/PIN detection (`containsLikelySecretToken`).
  3. `ACTION_SEND` & `ACTION_SEND_MULTIPLE` Share-to-Check parsing, embedded URL extraction, MIME rejection, and mandatory `requiresExplicitConfirmation: true`.
  4. `SecureStore` session token validation and `public:`-only offline cache isolation.
  5. `SajagApiClient` integration with `Idempotency-Key` and `Bearer` auth headers.
- **Backend & Web Regression (`pnpm typecheck && pnpm lint && pnpm test && pnpm build`):** `0` TypeScript/ESLint errors, `22/22` Vitest files (`90/90` tests) passed, `next build` succeeded including `/api/v1/awareness`.

## 2. Physical Device & Emulator Testing Status
- **Environment Limitation:** Neither Android SDK (`ANDROID_HOME`) nor `adb`/`gradle` is installed on the current macOS build host. Real-device Share-to-Check testing across SMS, WhatsApp, Telegram, Chrome, and Gmail and TalkBack/low-end device validation remain pending on an Android SDK / EAS Build environment.
