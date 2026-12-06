# SAJAG (সজাগ) — Security Governance & Responsibility Model

**Date:** 2026-12-06  
**References:** OWASP Top 10, OWASP ASVS, OWASP API Security Top 10, NIST CSF / SSDF *(used as engineering benchmarks, not certification claims)*.

---

## 1. Ten Core Security Principles
1. Least privilege  2. Defence in depth  3. Secure defaults  4. Zero trust between components  5. Data minimisation  6. Explicit trust boundaries  7. Fail securely  8. Auditable privileged actions  9. Secure development lifecycle (SDLC)  10. Continuous vulnerability management.

## 2. Responsibility Matrix (Small-Team Model)

| Role | Security Responsibilities | Separation Guardrail |
| :--- | :--- | :--- |
| **Project Owner** | Final sign-off on Gates A–D, production deployments, secrets access, incident notifications | Approves high-impact changes & model promotions |
| **App Developer** | Zod validation, React XSS prevention, `server-only` boundaries, unit/security tests | Cannot deploy unreviewed code directly to `main` |
| **Infra Admin** | Vercel env isolation, Neon/Upstash access, CI/CD branch protection | No production DB access from local dev |
| **ML & Data Admin** | Dataset provenance, license isolation, PII redaction verification, Model Cards | Cannot publish raw user reports |
| **Moderator / Reviewer** | Triage redacted reports, verify/dispute indicators | Cannot modify system roles or export raw DB |
| **Security Reviewer** | Periodic code/dependency review, VAPT coordination (`Gate G4`) | Independent of feature author for Gate G4 |
