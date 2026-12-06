# Cross-Platform Test Matrix (Web, Android & Backend)

| Feature | Web | Android | Backend | Verification Evidence |
|---|---|---|---|---|
| Message checking | Tested (Playwright + Vitest) | Tested (`android-app.test.ts` + `system-qa-integration.test.ts`) | Tested (`POST /api/v1/analyze/message`) | Identical `likely_scam` / `suspicious` verdicts for shared Bangla MFS input |
| URL checking | Tested (Playwright + Vitest) | Tested (`mobileUrlSchema` + `SajagApiClient`) | Tested (`POST /api/v1/analyze/url`) | SSRF & private IP blocking enforced identically |
| Verdict & Evidence | Tested (`results-experience.test.tsx`) | Tested (`app/results/[id].tsx`) | Tested (`orchestrateAnalysis`) | 4-tier verdict taxonomy preserved |
| Scam reporting | Tested (`reporting.test.ts` + E2E) | Tested (`app/report.tsx`) | Tested (`POST /api/v1/reports`) | Moderation consent & PII redaction enforced |
| Public scam alerts | Tested (`threat-intelligence.test.ts`) | Tested (`SajagApiClient.getPublicAlerts`) | Tested (`GET /api/v1/intelligence`) | Approved/non-expired items only |
| Awareness centre | Tested (`awareness.test.ts` + E2E) | Tested (`SajagApiClient.getPublishedAwareness`) | Tested (`GET /api/v1/awareness`) | Drafts excluded |
| Account & Privacy | Tested (`user-dashboard.test.ts` + E2E) | Tested (`secure-session.ts` + `account.tsx`) | Tested (`/api/v1/dashboard/*`) | `401` unauthenticated & `403` IDOR enforced |
