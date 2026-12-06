# Next Sprint Recommendation — SAJAG

All software engineering, QA, security hardening, pilot readiness, institutional sandbox, and national launch planning work packages (`Prompts 40–84`) are complete on `v1.0.0-rc.1`.

## Exact Execution Sequence for Project Owner
1. **Provision `DEC-012` Infrastructure:** Neon PostgreSQL (`sin1`), Upstash Redis (`sin1`), Vercel Staging/Production (`sin1`), Sentry, Resend, and `EX-01` domain.
2. **Execute Stage A Live Rehearsal:** Run `pnpm db:migrate`, `/api/v1/health/ready`, isolated Neon backup restore drill, and staging E2E.
3. **Close `EX-04` & `EX-05`:** Complete Bangladesh legal review and independent penetration test on staging.
4. **Authorize Stage B Closed Alpha (`Gate E`):** Collect real-world Bangla/Banglish/EN evidence with `10–20` consented participants before `Gate G4` public launch.
