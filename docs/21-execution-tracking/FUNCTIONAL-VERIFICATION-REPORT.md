# Functional Verification Report — Directive 001

| Journey / Feature | Status | Evidence | Notes |
| :--- | :---: | :--- | :--- |
| Public Homepage, BN/EN Switcher & Awareness Centre | **Functional (Verified)** | `public-routes.test.tsx`, `home.test.tsx`, `awareness.test.ts` | `22/22` static pages compiled |
| Message & URL Checking (`/api/v1/analyze/{message,url}`) | **Functional (Verified)** | `message-check.test.ts`, `url-check.test.ts`, `analysis-orchestrator.test.ts` | Reuses `orchestrateAnalysis()` |
| 4-Verdict Policy, Explanations & Guidance | **Functional (Verified)** | `verdict-engine.test.ts` (`7/7`), `results-experience.test.tsx` | Never returns `"Safe"` |
| Reporting, Feedback & Threat Intel Lookup | **Functional (Unit)** | `reporting.test.ts`, `threat-intelligence.test.ts` | Live DB persistence awaits `DEC-012` |
| Admin Moderation & RBAC/MFA | **Fixed & Verified** | `admin-workspace.test.ts`, `security-hardening.test.ts` | Fixed `requireAdminPageSession` MFA bypass |
| User Dashboard (`/api/v1/dashboard/*`) | **Functional (Unit)** | `user-dashboard.test.ts` (`4/4`) | Live Better Auth DB awaits `DEC-012` |
| Partner Sandbox API (`/api/partner/v1/*`, `/developers`) | **Functional (Sandbox)** | `ecosystem-partner.test.ts` (`2/2`) | In-memory sandbox only (`BLK-06`) |
| ML Retraining & File Uploads | **Disabled by Design** | `ml-pipeline.test.ts`, `FILE_UPLOAD_SECURITY_REVIEW.md` | Fail-safe verified |
