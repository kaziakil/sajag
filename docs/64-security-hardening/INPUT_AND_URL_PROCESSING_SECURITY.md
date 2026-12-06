# Input and URL Processing Security — SAJAG

## 1. Message Input Processing
- **Unicode Normalization:** `normaliseMessagePreserveSignals()` applies `NFC` normalization and outer trimming while preserving Bangla script, punctuation, and embedded URLs without executing HTML/scripts.
- **XSS / Sanitization:** `src/lib/security/sanitize.ts` and React's default escaping prevent DOM-based XSS when rendering user-submitted text in results and moderation queues.
- **Secret Scrubbing:** `redactSensitiveTokens()` replaces 10/13/17-digit NID patterns with `[NID_REDACTED]` and PIN/OTP/password values (English and Bangla keywords: `pin`, `otp`, `পিন`, `ওটিপি`, `password`, `পাসওয়ার্ড`) with `[SECRET_REDACTED]`.

## 2. URL Processing & SSRF Prevention
- **No Blind Server-Side Fetching:** SAJAG's URL analyzer (`/api/v1/analyze/url`) performs canonicalization, lexical/homograph inspection, brand-impersonation checks, and verified threat-intel matching **without** blindly fetching arbitrary user-supplied URLs from the application server, eliminating classic SSRF vectors against internal VPC/metadata endpoints.
- **Privacy Stripping:** `src/lib/security/url-privacy.ts` sanitizes sensitive query parameters prior to display/storage.

## 3. Verification
- Verified by `tests/unit/url-check.test.ts`, `tests/unit/message-check.test.ts`, `tests/unit/preprocessing.test.ts`, and `tests/unit/validation.test.ts` within the `120/120` passing Vitest suite.
