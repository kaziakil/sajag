# Launch-Day Operations Playbook — SAJAG

## 1. Explicit Launch Roles (Combinable in Lean Team)
- **Launch Owner:** Final go/no-go & pause authority (`Gate G4`).
- **Technical / SRE Lead:** Vercel, Neon, Upstash, Sentry, `/api/v1/health/ready`, rollback alias.
- **Security & Moderation Lead:** Admin queue, MFA, PII redaction & indicator revocation.
- **Support & Comms Lead:** User ticket triage & approved incident notices.

## 2. Launch-Day Checklist & Incident Pause Triggers
- Verify `/api/v1/health` (`200`), `/api/v1/health/ready` (`200`, `database: "reachable"`), Redis `mode: "upstash"`, Neon backup snapshot, and `no-store`/CSP headers.
- **Immediate Pause Triggers:** Any PII/OTP leakage, unverified intelligence publication, auth/RBAC bypass, or systemic 5xx/false-reassurance regression.
