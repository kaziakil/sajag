# Trust Boundary and Data Flow — SAJAG

## 1. Trust Boundaries
1. **TB-1: Untrusted Public Client -> Next.js Edge / API Layer**
   - Public browsers, mobile webviews, and automated clients send HTTP requests to `/check/*`, `/report`, `/api/v1/*`.
   - Enforced controls: Zod schema validation, HTTP security headers (`CSP`, `X-Frame-Options: DENY`), rate limiting, `Cache-Control: no-store`.
2. **TB-2: Authenticated User -> Personal Dashboard (`/dashboard/*`, `/api/v1/dashboard/*`)**
   - Requires verified user session (`authenticated_user`). Enforces strict user-scoped ownership checks for history, saved items, export, and deletion.
3. **TB-3: Staff / Moderator / Admin -> Admin Workspace (`/admin/*`, `/api/v1/admin/*`)**
   - Requires `moderator`, `admin`, or `system_operator` role AND `mfaVerified: true` for `moderator`/`admin` (`assertRole()`).
4. **TB-4: Next.js Server -> Internal ML / Threat-Intel / PostgreSQL**
   - Protected by `import "server-only"` and `parseServerEnv()`. Client bundles never receive `DATABASE_URL` or `BETTER_AUTH_SECRET`.

## 2. Sensitive Data Flow (Message & URL Check)
```text
User Input (Client)
  -> Non-blocking PII heuristic warning (hasLikelySensitiveSecret)
  -> HTTPS POST /api/v1/analyze/message | /api/v1/analyze/url
  -> Zod Input Validation + Rate Limit Check
  -> Server-Side Redaction (redactSensitiveTokens -> [NID_REDACTED], [SECRET_REDACTED])
  -> Preprocessing + Rule Engine + ML Classifier + Verified Threat Intel Lookup
  -> Evidence Fusion + Conservative Verdict Engine
  -> Safe JSON Response (Cache-Control: no-store, no stack traces)
```
