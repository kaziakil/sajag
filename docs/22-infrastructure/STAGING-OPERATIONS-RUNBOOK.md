# SAJAG — Staging Operations Runbook

*(See also [`docs/05-infrastructure-and-devops/INFRASTRUCTURE-AND-OPERATIONS-RUNBOOK.md`](../05-infrastructure-and-devops/INFRASTRUCTURE-AND-OPERATIONS-RUNBOOK.md) for full architecture details.)*

1. **Staging Deployment:** Configure staging env vars in Vercel + GitHub `staging` Environment -> run `pnpm db:migrate` against `DATABASE_URL_UNPOOLED` -> trigger `.github/workflows/release.yml` (`target_environment: staging`) -> run `pnpm staging:verify --url <STAGING_URL>`.
2. **Environment Variable Rotation:** Rotate secret in provider dashboard -> update Vercel Staging Environment Variables -> trigger redeployment -> verify `/api/v1/health/ready`.
3. **Database Migration:** Always validate with `pnpm exec drizzle-kit check` first; apply with `DATABASE_URL_UNPOOLED` (`pnpm db:migrate`). Never auto-migrate on app boot.
4. **Database Recovery:** Create Neon PITR branch at pre-incident timestamp -> validate schema & counts -> update `DATABASE_URL` if cutover is required.
5. **Redis / Auth / Resend / Sentry Outage:** Monitor `/api/v1/health/ready`; Redis degrades to 50%-capped in-memory rate limiting, Resend logs `delivery_failed`, Sentry degrades non-blockingly.
6. **Application Rollback & Security Incident:** Promote previous Vercel deployment immediately; suspend alpha invitations per [`CLOSED-ALPHA-FRAMEWORK-AND-CONSENT.md`](../07-closed-alpha/CLOSED-ALPHA-FRAMEWORK-AND-CONSENT.md) and escalate to Owner.
