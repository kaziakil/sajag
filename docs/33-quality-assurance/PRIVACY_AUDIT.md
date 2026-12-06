# Privacy Audit

## 1. Verified Data-Protection Controls
- **OTP/PIN Redaction:** Sensitive tokens are redacted in preprocessing and never logged in structured JSON logs.
- **Public-Only Offline Cache:** `android-app/src/core/storage/offline-cache.ts` rejects non-`public:` keys.
- **Zero Auto-Claiming:** Signing into `/dashboard` never silently claims prior anonymous browser checks.
- **Unbundled Consent:** Research/model-improvement toggles default to `false` and never block core checking.
- **Internal Note Isolation:** `internalReviewNotes` are stripped from user-facing report history.
- **No-Store Caching:** `/api/v1/dashboard/*` responses set `Cache-Control: no-store`.
