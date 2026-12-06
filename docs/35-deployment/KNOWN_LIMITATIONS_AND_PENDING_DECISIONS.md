# Known Limitations and Pending Decisions

1. **External Cloud Provisioning (`DEC-012`):** GitHub remote (`kaziakil/SAJAG`), Vercel project link, Neon `DATABASE_URL`, Upstash Redis credentials, `BETTER_AUTH_SECRET`, `RESEND_API_KEY`, and `SENTRY_DSN` are not yet provisioned.
2. **No Live Staging URL Yet:** Because `vercel` CLI and cloud credentials are absent on this host, live staging deployment could not be executed automatically.
3. **Android Binary & Push Credentials Pending:** `eas build` and Firebase `google-services.json` remain pending.
