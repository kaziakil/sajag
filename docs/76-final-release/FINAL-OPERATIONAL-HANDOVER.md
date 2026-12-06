# Final Operational Handover — SAJAG

- **Technical Ownership:** Git repository (`main`), Vercel (`vercel.json`), Neon Drizzle migrations (`src/db/migrations/`), Upstash Redis (`src/server/rate-limit/limiter.ts`), CI/CD (`.github/workflows/{ci,release}.yml`), and `docs/01-governance/` registers.
- **Detection & Intelligence Governance:** Rules (`rules-1.0.0`), fusion (`fusion-1.0.0`), 4-verdict policy (`src/server/verdict/`), and `moderator` -> `admin` threat-intel publishing boundaries (`src/server/security/rbac.ts`).
- **Security, Privacy & Support:** PII redaction (`pii-redactor.ts`), privacy-preserving analytics (`events.ts`), 8 incident runbooks (`docs/69-release-hardening/`), and partner sandbox termination (`terminateSandboxPartner`).
- **Documentation Index:** All 85-prompt deliverables are indexed in `README.md` (`docs/01-governance/` through `docs/76-final-release/`).
