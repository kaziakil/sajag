# Partner API Architecture Review — SAJAG

## 1. Existing Endpoints & Sandbox Layer
- **Public Analysis Routes:** `POST /api/v1/analyze/message`, `POST /api/v1/analyze/url`, `GET /api/v1/results/{id}`, `GET /api/v1/analysis/{id}/status`.
- **Existing Sandbox Module (`src/server/ecosystem/partner-sandbox.ts`):** Enforces `environment: "sandbox"`, scopes (`check:message`, `check:url`, `intel:read`, `intel:contribute`), token revocation (`revokeSandboxCredential`), cross-partner isolation, and candidate-only ingestion (`status: "candidate"`, PII-redacted).

## 2. Gaps Before Production Partner API
- Persist partner credentials (`SHA-256` hashed API keys / OAuth2 client credentials) in PostgreSQL rather than in-memory `Map`.
- Add per-partner Redis rate-limit/quota metering, `Idempotency-Key` enforcement across all partner write endpoints, request signing/replay protection, and partner-scoped audit logs.
- **Invariant:** Partner responses must **never** expose raw participant reports, moderator notes, or PII.
