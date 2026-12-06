# SAJAG (সজাগ) — Authentication Security Assessment

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-12` |

---

## Mitigations Implemented

- **Brute Force:** Upstash Redis rate limiting (`checkRateLimit("admin", clientIp)`) on `POST /api/auth/*`.
- **Open Redirects:** `isSafeRelativeRedirect()` rejects `https://` and `//` targets.
- **Account Enumeration:** `/admin/login` displays generic non-enumerating error copy.
- **Cookie / XSS / CSRF:** `httpOnly: true`, `sameSite: "lax"`, `secure` in production.
- **Privilege Escalation:** Server-side `assertRole()` + `hasPermission()` + `/admin` server redirect.
