# Android Application Architecture

## 1. Directory Structure (`android-app/`)
- `app/`: Expo Router file-based navigation (`_layout.tsx`, `(tabs)/{index,check,alerts,learn,account}.tsx`, `results/[id].tsx`, `report.tsx`)
- `src/core/config/`: Environment & HTTPS enforcement (`env.ts`)
- `src/core/design-system/`: Accessible colours, 4-verdict tokens, typography, 48dp touch targets (`tokens.ts`)
- `src/core/localisation/`: Bangla-first & English dictionary (`i18n.ts`)
- `src/core/networking/`: Centralised API client with idempotency & error normalisation (`api-client.ts`)
- `src/core/security/`: Zod validators, OTP/PIN warning detector, `ACTION_SEND` parser, SecureStore session wrapper (`validators.ts`, `secure-session.ts`)
- `src/core/storage/`: Public-only offline cache (`offline-cache.ts`)
- `plugins/`: Custom Android Manifest & Share-to-Check config plugin (`withSajagShareIntent.js`)
- `tests/`: Automated Vitest unit & integration tests (`android-app.test.ts`)
