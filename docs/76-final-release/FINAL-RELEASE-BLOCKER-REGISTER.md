# Final Release Blocker Register — SAJAG

| Blocker ID | Severity | Description | Status | Owner / Resolution Path |
| :--- | :---: | :--- | :---: | :--- |
| **`BLK-01` (`DEC-012`)** | **P0** | Managed Neon PostgreSQL, Upstash Redis, Vercel Staging/Prod, Sentry & Resend not yet provisioned | **Open (Blocked)** | Owner provisions accounts & binds secrets |
| **`BLK-02` (`EX-05`)** | **P0** | Independent third-party penetration test against live staging not yet executed | **Open (Blocked)** | Execute after `DEC-012` staging is live |
| **`BLK-03` (`EX-04`)** | **P0** | Qualified Bangladesh legal review of `/privacy`, `/terms` & intel disclaimers pending | **Open (Blocked)** | Legal counsel sign-off |
| **`BLK-04` (`EX-01`)** | **P1** | Official production domain & DNSSEC/TLS configuration pending | **Open (Blocked)** | Owner domain binding |
| **`BLK-05` (`Gate E`)** | **P1** | Stage B field evaluation of BN/Banglish FPR/FNR on real consented inputs pending | **Open (Blocked)** | Execute after `DEC-012` + `EX-04`/`EX-05` |
| **`BLK-06` (Partner DB)** | **P2** | `partner-sandbox.ts` uses in-memory `Map` (acceptable for sandbox; needs DB for prod partners) | **Accepted Deferral** | Stage 7 post-pilot partner hardening |
