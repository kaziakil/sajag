# Reliability and Failure Injection Report

Verified across `tests/unit/verdict-engine.test.ts`, `unified-fusion.test.ts`, `ml-pipeline.test.ts`, `results-experience.test.tsx`, and `backend-foundation.test.ts`:
- Unconfigured `DATABASE_URL` returns `503 SERVICE_UNAVAILABLE` on `/api/v1/health/ready`, `/api/v1/results/[id]`, `/api/v1/analysis/[id]/status`, and `/api/v1/feedback`.
- Disabled/unavailable ML preserves deterministic rule + intel evidence without failing analysis.
- Failed or partial rule execution routes to `cant_tell` — never `no_red_flags_found`.
