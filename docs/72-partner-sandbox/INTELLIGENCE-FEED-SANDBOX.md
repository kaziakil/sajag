# Intelligence Feed Sandbox — SAJAG

- **Implemented Endpoint:** `GET /api/partner/v1/intelligence/feed` (`src/app/api/partner/v1/intelligence/feed/route.ts`).
- **Scope Required:** `intel:read`.
- **Synthetic Labeling:** Returns `environment: "sandbox"`, `synthetic: true`, `version: "sandbox-feed-v1"`, and synthetic `.example.test` indicators (`syn-ind-001`, `syn-ind-002`) with provenance, `firstSeen`, `lastVerified`, and `expiresAt`.
- **Zero Production Data:** Never exposes real verified indicators, unverified reports, or PII.
