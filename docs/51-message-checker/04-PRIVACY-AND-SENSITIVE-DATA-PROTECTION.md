# 04 — Privacy and Sensitive-Data Protection

**Work Package:** `ST06-PH17-WP01`  
**Implementation:** [src/lib/security/pii-redactor.ts](../../src/lib/security/pii-redactor.ts)

1. Pre-submission warning banner advises citizens never to share OTPs, PINs, passwords, or bank/card details.
2. `hasLikelySensitiveSecret(text)` detects OTP/PIN-like patterns in real time and surfaces a clear warning without echoing the secret value.
3. `redactSensitiveTokens()` redacts detected secrets (`[SECRET_REDACTED]`) and NID patterns (`[NID_REDACTED]`) server-side before secondary use/logging.
4. Raw message content is never placed in URLs, analytics events, or unredacted logs.
