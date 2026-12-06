# 06 — Partner Integration Architecture

Built on SAJAG's existing Next.js `/api/v1/*` architecture and prototyped in `src/server/ecosystem/partner-sandbox.ts`:
- Versioned REST JSON endpoints with `Cache-Control: no-store`.
- Partner organisation isolation (`partnerId`), scoped permissions (`check:message`, `check:url`, `intel:read`, `intel:contribute`), token expiry/revocation, and Upstash Redis rate limiting (`DEC-012`).
