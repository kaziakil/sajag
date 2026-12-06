# SAJAG (সজাগ) — Application & Infrastructure Security Requirements

**Date:** 2026-12-06  
*(Aligned with OWASP Top 10 / API Security Top 10 / ASVS best practices. Referencing standards does not imply formal certification.)*

---

## 1. Frontend & Backend Controls

- **Frontend:** Strict React JSX escaping (no `dangerouslySetInnerHTML` on untrusted text), strict Content Security Policy (CSP), `rel="noopener noreferrer"` on external links, no secrets in `NEXT_PUBLIC_`.
- **Backend & API:** Zod schema validation at every `/api/v1/` boundary, payload size caps (e.g., ≤ 2,000 chars), Upstash Redis rate limiting, `Cache-Control: no-store` on analysis responses, non-leaking error envelopes (`apiError`), and `import "server-only"` on privileged modules.

## 2. Database, Admin & Deployment Controls

- **Database (Neon + Drizzle):** Parameterised Drizzle queries only, TLS enforced (`?sslmode=require`), least-privilege DB roles, reviewed SQL migrations, and Neon PITR backups before Production.
- **Administrative Security:** Mandatory MFA for all moderators/admins, strict RBAC separation (`user` vs `moderator` vs `admin`), immutable audit logs for all moderation/publish/appeal actions.
- **Vercel & CI/CD:** Isolated Development, Preview, and Production secrets; protected `main` branch; `pnpm audit` + TypeScript + ESLint + Vitest CI gates; documented rollback to immutable Vercel deployments.

## 3. Third-Party Provider Assessment Checklist

Before sending **any** user data to an external API (e.g., Sentry, Resend, PostHog, FastAPI host, Web Risk), document: data transmitted, processing region, retention, subprocessors, DPA availability, and *Act No. 63 of 2026* cross-border implications.
