# SAJAG (সজাগ) — Authentication Implementation Backlog

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-17` |

---

## Remaining Stage 5/6 Tasks

1. Provision `BETTER_AUTH_SECRET`, `DATABASE_URL`, and `RESEND_API_KEY` (`DEC-012`).
2. Generate Better Auth Drizzle tables (`npx auth@latest generate`) + migrate to dev Neon.
3. Wire Resend email verification & password-reset templates.
4. Test end-to-end TOTP 2FA enrollment and live `/admin` session flow.
