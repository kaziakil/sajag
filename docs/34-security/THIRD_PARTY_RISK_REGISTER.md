# Third-Party Risk Register

| Provider / Service | Purpose | Data Access | Provisioning Status | Key Risks & Mitigations |
|---|---|---|---|---|
| **Vercel** | Web & API hosting | HTTP requests, env secrets | Pending production link | Strict headers, `no-store` on private APIs, `DEC-012` env isolation |
| **Neon (PostgreSQL)** | Primary relational DB | Redacted checks, accounts, intel | Pending `DEC-012` | TLS in transit, encrypted at rest, least-privilege DB role |
| **Upstash (Redis)** | Rate limiting & ephemeral cache | Rate-limit counters | Pending `DEC-012` | TLS + token auth, short TTLs, no raw messages |
| **Better Auth** | Session & identity | User auth records | Configured in app | Secure cookies, `mfaVerified` checks, `BETTER_AUTH_SECRET` |
| **Expo / EAS & Google Play** | Android build & distribution | Build artefacts | Pending `eas build` | Signed keystore, zero embedded backend secrets |
| **npm / pnpm Registry** | JS/TS dependencies | Build-time only | Active (`pnpm audit`: 0 high/crit CVEs) | Frozen lockfile in CI, `pnpm audit` monitoring |
