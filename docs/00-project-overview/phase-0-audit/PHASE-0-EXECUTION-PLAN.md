# WP 0.8: Phase 0 Next-Stage Execution Plan — SAJAG

Because codebase implementation for `v1.0.0-rc.1` is complete and locally verified, the immediate post-Phase-0 execution plan is **external gate closure**:
1. **`EXT-01` (`DEC-012` & `EX-01`):** Owner provisions Neon (`sin1`), Upstash (`sin1`), Vercel Staging/Prod (`sin1`), Sentry, Resend, and production domain.
2. **`EXT-02` (Stage A Rehearsal):** Run `pnpm db:migrate`, `/api/v1/health/ready`, and isolated Neon backup restore test in staging.
3. **`EXT-03` (`EX-04` & `EX-05`):** Complete Bangladesh legal review and independent staging penetration test.
4. **`EXT-04` (`Gate E` -> `Gate G4`):** Run Stage B Closed Alpha (`10–20` participants) to measure real BN/Banglish FPR/FNR before any public launch (`Gate G4`/`G5`).
