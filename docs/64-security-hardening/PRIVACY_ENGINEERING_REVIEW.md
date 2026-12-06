# Privacy Engineering Review — SAJAG

## 1. Data Minimization & PII Protection
- **Client-Side Proactive Warning:** `hasLikelySensitiveSecret()` in `src/lib/security/pii-redactor.ts` warns users in real time if their pasted message appears to contain an OTP, PIN, password, or Bangladesh NID (`10`, `13`, or `17` digits) before submission.
- **Server-Side Redaction:** `redactSensitiveTokens()` redacts NID numbers (`[NID_REDACTED]`) and PIN/OTP/password values (`[SECRET_REDACTED]`) in both English and Bangla (`পিন`, `ওটিপি`, `পাসওয়ার্ড`) prior to secondary storage or moderator review.
- **URL Privacy Hygiene:** `src/lib/security/url-privacy.ts` strips sensitive tracking/token parameters.
- **No Unnecessary Account Requirement:** Public message checking, URL checking, awareness reading, and scam reporting work without forcing user registration.

## 2. User Privacy Rights (Implemented APIs)
- **Data Export:** `/api/v1/dashboard/data/export` (`generateUserDataExport` in `src/server/dashboard/service.ts`).
- **Account & Data Deletion:** `/api/v1/dashboard/data/delete` (`requestAccountDeletion` in `src/server/dashboard/service.ts`).
- **Privacy & Notification Preferences:** `/dashboard/settings/privacy`, `/api/v1/dashboard/settings`, `/api/v1/dashboard/notifications`.
- **Verification:** Covered by `tests/unit/security-hardening.test.ts` and `tests/unit/user-dashboard.test.ts`.
