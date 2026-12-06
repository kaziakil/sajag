# Next Sprint Recommendation — SAJAG

1. **Owner Action (`DEC-012`):** Provision Vercel (`sin1`), Neon PostgreSQL (`sin1`), Upstash Redis (`sin1`), Sentry, and Resend, and bind `VERCEL_*` secrets in GitHub.
2. **Stage A Live Execution:** Deploy `v1.0.0-rc.1` to staging via `.github/workflows/release.yml`, run `pnpm db:migrate`, verify `/api/v1/health/ready`, and complete the isolated Neon backup restore drill.
3. **External Gates (`EX-04`, `EX-05`):** Complete Bangladesh legal review and independent pentest on staging.
4. **Stage B Closed Alpha (Gate E):** Upon owner approval, launch invitation-only Stage B (`10–20` participants) to collect real-world BN/Banglish/EN evidence.
