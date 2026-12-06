# SAJAG (সজাগ) — Authentication & Session Security

**Date:** 2026-12-06

---

- **Consumer Access:** Anonymous-first—zero registration required for message/URL checks, feedback, or recovery help.
- **Admin / Moderator Auth (Better Auth — Pending `DEC-006` Spike):**
  - **MFA:** Mandatory TOTP/passkey MFA for all `super_admin`, `moderator`, and `intel_reviewer` accounts.
  - **Session Cookies:** `HttpOnly`, `Secure`, `SameSite=Lax` (CSRF-safe with Origin/Host checks on mutations), short idle/absolute expiry (e.g., 8h admin session), immediate server-side revocation on logout/role change.
  - **Abuse Controls:** Upstash Redis brute-force throttling on login/reset endpoints; generic error responses preventing account enumeration.
  - **Verification Tests:** Unauthenticated access (`401`), expired/revoked session rejection, MFA bypass attempt, and CSRF origin-mismatch check.
