# WP 0.5: Security, Privacy & Legal Baseline — SAJAG

- **Verified Technical Controls:** `next.config.ts` (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `no-store`), `parseServerEnv()` browser guard, `redactSensitiveTokens()` (NID/PIN/OTP in EN & BN), zero raw messages/URLs in `events.ts`, no blind server-side URL fetching (`ADR-005`), and `0` High/Crit prod audit vulnerabilities.
- **Open Legal & Security Gates:** `EX-04` (Bangladesh Cyber Security Act / data-protection & intermediary safe-harbor counsel review) and `EX-05` (independent penetration test on `DEC-012` staging). No compliance certification is claimed prior to counsel/pentest sign-off.
