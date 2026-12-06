# Android Security Hardening

## 1. Implemented Protections (`android-app/`)
- **Transport & Storage:** `assertHttpsApiUrl` enforces HTTPS; `plugins/withSajagShareIntent.js` sets `usesCleartextTraffic="false"` and `allowBackup="false"`; tokens stored in `expo-secure-store` only.
- **Minimum Permissions:** Only `INTERNET` and `POST_NOTIFICATIONS`; `READ_SMS`, `RECEIVE_SMS`, `READ_CONTACTS`, `READ_CALL_LOG`, `ACCESS_FINE_LOCATION`, `CAMERA`, and `RECORD_AUDIO` are blocked in `app.config.ts`.
- **Share-to-Check Safety:** `parseIncomingShareIntent` validates `ACTION_SEND`/`ACTION_SEND_MULTIPLE` MIME types and payload size and mandates `requiresExplicitConfirmation: true`.
