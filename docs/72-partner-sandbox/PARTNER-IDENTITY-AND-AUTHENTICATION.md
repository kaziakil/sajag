# Partner Identity and Authentication — SAJAG

- **Implementation (`src/server/ecosystem/partner-sandbox.ts`):**
  - Credentials are hashed via `sha256:${createHash("sha256").update(rawToken).digest("hex")}` before indexing in `partnerCredsByHash` (raw tokens are never stored).
  - Supports creation (`registerSandboxPartner`), rotation (`rotateSandboxCredential`, which revokes the prior key immediately), revocation (`revokeSandboxCredential`), and expiration checks (`expiresAt`).
  - Scope checks (`check:message`, `check:url`, `intel:read`, `intel:contribute`) return HTTP `403 AUTHORISATION_ERROR` when missing.
- **Production Gap:** Persistence in PostgreSQL (replacing in-memory `Map`) is deferred until `DEC-012` + Stage 7 partner approval.
