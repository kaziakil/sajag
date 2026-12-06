# Execution Defect Backlog — Directive 001

| ID | Severity | Description | Status | Resolution / Next Action |
| :--- | :---: | :--- | :---: | :--- |
| `ISSUE-010` | **P1** | `requireAdminPageSession()` omitted `mfaVerified` check for `moderator`/`admin` SSR pages | **Resolved & Verified** | Fixed in `src/server/admin/page-guard.ts`; regression test in `security-hardening.test.ts` |
| `ISSUE-001` | **P0** | Live Neon/Upstash/Vercel/Sentry/Resend (`DEC-012`) unprovisioned | **Blocked (External)** | Owner provisions `DEC-012` staging/prod accounts |
| `ISSUE-002` | **P0** | Independent staging penetration test (`EX-05`) not executed | **Blocked (External)** | Execute after `DEC-012` staging is live |
| `ISSUE-003` | **P0** | Bangladesh legal counsel review (`EX-04`) pending | **Blocked (External)** | Legal counsel sign-off |
| `ISSUE-004` | **P1** | Official production domain & DNS (`EX-01`) unconfigured | **Blocked (External)** | Owner domain binding |
| `ISSUE-005` | **P1** | Stage B real-world BN/Banglish accuracy unmeasured | **Blocked (Gate E)** | Run Stage B Closed Alpha after `DEC-012` + `EX-04`/`EX-05` |
| `ISSUE-006` | **P2** | `partner-sandbox.ts` uses in-memory `Map` (sandbox only) | **Deferred (Stage 7)** | Persist in PostgreSQL before production partner access |
