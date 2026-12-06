# 10 — Result Retrieval API

**Work Package:** `ST06-PH19-WP01`  
**Route:** `GET /api/v1/results/[id]` ([src/app/api/v1/results/[id]/route.ts](../../src/app/api/v1/results/[id]/route.ts))

Validates UUID (`400`), returns `503 SERVICE_UNAVAILABLE` if `DATABASE_URL` is unset, returns `404 NOT_FOUND` if missing, and returns safe metadata without raw inputs, internal weights, or credentials.
