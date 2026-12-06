# Module Integration Matrix

- **Checkers -> Orchestrator -> Fusion -> Verdict -> ResultDashboard -> Feedback/Report:** Connected end-to-end via `/api/v1/analyze/{message,url}`, `/api/v1/feedback`, and `/api/v1/reports`.
- **Report -> Moderation -> Threat-Intel Candidate -> Verified Indicator -> Public Directory / Fusion:** Connected with strict RBAC separation; reports never auto-publish.
- **Dashboard -> History / Reports / Notifications / Consent:** Connected via `/api/v1/dashboard/*` with cross-user IDOR enforcement.
- **Android Companion -> Backend APIs:** Connected via `SajagApiClient` with HTTPS, Bearer auth, and `Idempotency-Key` enforcement (`android-app.test.ts`).
