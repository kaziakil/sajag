# Android Security Review

## 1. Implemented Hardening
- **HTTPS Enforcement:** `assertHttpsApiUrl` rejects cleartext `http://` remote endpoints; `plugins/withSajagShareIntent.js` sets `android:usesCleartextTraffic="false"` and `android:allowBackup="false"`.
- **Secure Token Storage:** `expo-secure-store` (Keystore / EncryptedSharedPreferences) only.
- **Exported Components:** Only `MainActivity` is exported for launcher, `ACTION_SEND`/`ACTION_SEND_MULTIPLE`, and verified HTTPS App Links (`/results/`, `/intelligence/`).
- **Zero Embedded Secrets:** No API secrets or private keys are embedded in `android-app/`.
- **URL Safety:** Client-side validation blocks `javascript:`, `file:`, `ftp:`, `data:`, `intent:`, and private/local IPs before submission; submitted URLs are never auto-opened.
