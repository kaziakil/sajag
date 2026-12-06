# Deployment Handover (ST06-PH01-WP01)

## 1. Delivered Artefacts
- [vercel.json](file:///Users/kazi/Projects/SAJAG/vercel.json) (`nextjs`, `sin1` Singapore region, `maxDuration: 15`)
- [src/app/api/v1/status/route.ts](file:///Users/kazi/Projects/SAJAG/src/app/api/v1/status/route.ts) (`GET /api/v1/status`)
- [.github/workflows/ci.yml](file:///Users/kazi/Projects/SAJAG/.github/workflows/ci.yml) & [.github/workflows/release.yml](file:///Users/kazi/Projects/SAJAG/.github/workflows/release.yml)
- [tests/unit/deployment-readiness.test.ts](file:///Users/kazi/Projects/SAJAG/tests/unit/deployment-readiness.test.ts)
- 20 deployment & operations specifications in `docs/35-deployment/`

## 2. Immediate Next Steps for Owner
1. Push `main` to GitHub, link Vercel project, and provision Neon PostgreSQL, Upstash Redis, and `BETTER_AUTH_SECRET` (`DEC-012`).
2. Run `release.yml` against `staging` and verify `/api/v1/status` and `/api/v1/health/ready` return `configured` / `200`.
3. Run `eas build --platform android --profile preview` for internal Android testing.
