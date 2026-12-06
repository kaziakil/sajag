# Release Candidate Record — SAJAG (`v1.0.0-rc.1`)

- **Release Version:** `v1.0.0-rc.1` (`package.json` `0.1.0`)
- **Git Branch & Commit:** `main` @ `7e89c8b` (plus Sprint 29 final release docs)
- **Database Migration Version:** `src/db/migrations/0000_stale_jamie_braddock.sql`
- **Detection Ruleset / Fusion Versions:** `rules-1.0.0` / `fusion-1.0.0`
- **ML Model Status:** Disabled by default (`ml-pipeline.test.ts` fail-safe verified)
- **API Versions:** Public `/api/v1/*`, Partner Sandbox `/api/partner/v1/*`
- **Build & Test Verification:** `35/35` web test files (`121/121`), `5/5` Android tests, `0` High/Crit prod audit vulns, clean Next.js `16.5.0` Turbopack build (`22/22` static pages).
- **Status:** **Frozen & Isolated from Production** awaiting `DEC-012`, `EX-01`, `EX-04`, `EX-05`, Stage B validation, and Owner `Gate G4`.
