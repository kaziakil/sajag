# Release Candidate Manifest — SAJAG (`v1.0.0-rc.1`)

- **Release Candidate Version:** `v1.0.0-rc.1` (`package.json` `0.1.0`)
- **Branch / Baseline Commit:** `main` @ `fb0f15f` (plus Sprint 22 docs)
- **Rule-Set Version:** `rules-1.0.0`
- **Fusion Policy Version:** `fusion-1.0.0`
- **ML Model Status:** Disabled by default (`ml-pipeline.test.ts` fail-safe verified; retraining deferred)
- **Database Migration:** `src/db/migrations/0000_stale_jamie_braddock.sql`
- **Runtime & Hosting:** Node `24`, Next.js `16.5.0`, Vercel `sin1` (`maxDuration: 15s`), Neon PostgreSQL (`neon-http`), Upstash Redis REST
- **Feature Posture:** File uploads disabled; public checking, reporting, awareness, user dashboard, and MFA-gated admin workspace enabled.
- **Production Status:** **ISOLATED FROM PRODUCTION** until `DEC-012`, `EX-04`, `EX-05`, and Owner `Gate G4` approval.
