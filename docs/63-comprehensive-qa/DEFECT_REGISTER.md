# Defect Register (Prompt 72 / Sprint 16)

- **Open P0 / P1 Defects:** `0` in local repository (`v1.0.0-rc.1`).
- **Note on Parallel E2E Contention:** Running `tests/e2e/smoke.spec.ts` with 4 parallel workers against a cold `next dev --turbopack` server timed out 2 tests at `30000ms` due to concurrent compilation; running with `--workers=1` passed `12/12` cleanly in `36.2s`. CI/staging E2E should run against a pre-built `next start` server or `--workers=1`.
