# 11 — Analysis Status API

**Work Package:** `ST06-PH19-WP01`  
**Route:** `GET /api/v1/analysis/[id]/status` ([src/app/api/v1/analysis/[id]/status/route.ts](../../src/app/api/v1/analysis/[id]/status/route.ts))

Validates UUID (`400`), checks `DATABASE_URL` (`503` if unconfigured), returns `{ analysisId, inputType, lifecycleState, createdAt }` (`404` if missing) without exposing stack traces or internal details.
