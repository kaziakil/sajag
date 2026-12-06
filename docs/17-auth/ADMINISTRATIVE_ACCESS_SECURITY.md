# SAJAG (সজাগ) — Administrative Access Security

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-09` |

---

## Protections

- **MFA (`twoFactor` plugin):** Configured in `src/server/auth/index.ts` (`issuer: "SAJAG"`) and enforced in `assertRole()`.
- **Rate Limiting:** `POST /api/auth/[...all]` applies `checkRateLimit("admin", clientIp)` (`60/60s` policy, returning `429` when exceeded).
- **Audit Logging:** `databaseHooks.session.create.after` emits structured `logEvent` entries without passwords or tokens.
