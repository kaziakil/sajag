# SAJAG (সজাগ) — URL Privacy & Sensitive Parameter Handling

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-06` |
| **File** | `src/lib/security/url-privacy.ts` |

---

## Sensitive Query Detection

`detectSensitiveUrlParams` flags common sensitive keys (`token`, `auth`, `session`, `sid`, `otp`, `pin`, `password`, `reset`, `code`, `key`, `sig`, `email`, `phone`, `uid`) and `@` email values pre-submit; server `preprocessUrl` masks them in `privacyRedactedUrl` and never logs raw URLs.
