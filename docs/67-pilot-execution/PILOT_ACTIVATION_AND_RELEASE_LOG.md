# Pilot Activation and Release Log — SAJAG

## 1. Activation Status
- **External Pilot Activation:** **Blocked** (`Gate C`, `Gate D`, `Gate E` blocked on `DEC-012`, `EX-04`, `EX-05`, and owner approval).
- **Controlled Access Method (Prepared for Stage B):** Invitation-only allowlist + time-limited access codes + environment-scoped feature flags (never relying on an obscure URL alone).

## 2. Pre-Activation Verification Checklist (To Execute Upon `DEC-012` + Gate E)
- [ ] Approved release candidate tag (`v1.0.0-rc.1+`) deployed via `.github/workflows/release.yml` (`staging` first, then `production` with owner approval).
- [ ] `/api/v1/health` (`200 OK`) and `/api/v1/health/ready` (`200 OK`, `database: "reachable"`).
- [ ] Upstash Redis rate limiting active (`mode: "upstash"`, zero `unconfigured_bypass`).
- [ ] Sentry error tracking, Neon PITR backup, and rollback alias verified.
- [ ] End-to-end smoke checks across `/`, `/check/message`, `/check/url`, `/report`, `/learn`, `/dashboard`, and `/admin`.
