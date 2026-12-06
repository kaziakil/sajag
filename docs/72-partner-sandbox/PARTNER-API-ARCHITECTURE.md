# Partner API Architecture — SAJAG

## 1. Boundary Separation
- **Public Individual APIs (`/api/v1/*`):** Public rate-limited checking, reporting, awareness, and user dashboard.
- **Internal Service Endpoints (`/api/internal/*`):** Server-only ML/orchestration.
- **Partner Sandbox APIs (`/api/partner/v1/*`):** Authenticated via `Authorization: Bearer <token>`, scoped (`check:message`, `check:url`, `intel:read`, `intel:contribute`), metered per `partnerId`, and isolated to `environment: "sandbox"` (`sandbox: true`).

All partner routes reuse `orchestrateAnalysis()` (`src/server/analysis/orchestrator.ts`) without duplicating detection logic.
