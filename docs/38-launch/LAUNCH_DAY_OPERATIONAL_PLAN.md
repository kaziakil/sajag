# Launch-Day Operational Plan

## 1. Pre-Launch Checklist
Confirm owner approval -> verify production Vercel deployment (`sin1`), DNS/HTTPS, Neon DB (`/api/v1/health/ready`), Upstash Redis, Better Auth, `/api/v1/status`, Sentry monitoring, backups, support email, and rollback procedure.

## 2. Launch-Day Roles (Small-Team Consolidation)
- **Launch Coordinator & Communications Lead:** Product Owner
- **Technical Lead, Ops Monitor & Security Escalation:** Engineering Lead
- **Support & Moderation Lead:** Designated Reviewer / Support Lead

## 3. Post-Launch Smoke Checks
Verify `/`, `/check/message`, `/check/url`, `/report`, `/intelligence`, `/learn`, `/api/v1/health/ready`, and `/api/v1/status` immediately after DNS/production promotion.
