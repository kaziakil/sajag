# SAJAG (সজাগ) — Prototype Handover & Next Phase Plan

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-17` |

---

## Handover Summary for Production Frontend & Backend Integration

1. **Reuse Directly:** `src/app/globals.css` tokens, `src/components/ui/*`, `SajagLogoMark`, `SiteHeader`, `SiteFooter`, `LocaleProvider`, `CheckerWorkspace`, and `VerdictCard`.
2. **Replace Mock Services:** Swap `runMockMessageAnalysis`, `runMockUrlAnalysis`, `submitMockFeedback`, and `submitMockReport` with real `fetch('/api/v1/...')` calls once Stage 5 API routes are implemented.
3. **Protect `/admin`:** Gate `/admin/*` behind Better Auth MFA + RBAC middleware (`DEC-015`, `DEC-025`) before any staging or production deployment.
4. **Run Usability Testing (`UX-20`):** Conduct `N = 10–12` moderated Bangla/Banglish sessions on the prototype before locking production copy.
