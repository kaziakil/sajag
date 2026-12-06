# 08 — URL Privacy and Sensitive Data Protection

**Work Package:** `ST06-PH18-WP01`  
**Implementation:** `src/lib/security/url-privacy.ts`

Detects sensitive query parameter keys (`token`, `otp`, `email`, etc.) and email-like values, alerts the user before submission, and replaces sensitive values with `[REDACTED]` in `privacyRedactedUrl` before secondary storage or logging.
