# API Contract and Consistency Audit

All `/api/v1/*` routes use `apiSuccess()` / `apiError()` from `src/lib/validation/api.ts`, Zod request schemas, `force-dynamic` where appropriate, `Cache-Control: no-store` via `next.config.ts`, and consistent `400`/`401`/`403`/`404`/`415`/`429`/`503` HTTP status codes.
