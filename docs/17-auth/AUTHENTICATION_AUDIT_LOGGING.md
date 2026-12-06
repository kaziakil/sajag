# SAJAG (সজাগ) — Authentication Audit Logging

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-14` |

---

## Audit Rules

- `databaseHooks.session.create.after` logs `{ event: "auth.session.create", actorId }` via `logEvent()` (`redactLogMetadata` strips `token`, `password`, `otp`, `pin`).
- Zero passwords, verification tokens, or session cookies are ever logged.
