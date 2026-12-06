# 01 — URL Checker Baseline Audit (Prompt 61 / Sprint 5)

**Work Package:** `ST06-PH18-WP01` (Prompt 61 — URL Checker, Phishing Detection Interface, URL Normalisation & Secure Analysis Workflow)  
**Audit Date:** 2026-12-07  
**Baseline Commit Prior to Sprint:** `8132879`

---

## 1. Existing Implementation Inventory

| Surface | Existing File | Status |
|---|---|---|
| **Route (`/check/url`)** | `src/app/check/url/page.tsx` | **Already Implemented** |
| **Form Component (`UrlCheckerForm`)** | `src/features/url-check/url-checker-form.tsx` | **Already Implemented** |
| **Validation & SSRF Guard** | `src/lib/validation/forms.ts` (`urlInputSchema`) | **Already Implemented** |
| **Sensitive URL Param Detector** | `src/lib/security/url-privacy.ts` (`detectSensitiveUrlParams`, `SENSITIVE_URL_PARAM_KEYS`) | **Already Implemented** |
| **Static URL Preprocessor & Normaliser** | `src/server/url-processing/analyzer.ts` (`preprocessUrl`) & `shorteners.ts` | **Already Implemented** |
| **Backend API (`POST /api/v1/analyze/url`)** | `src/app/api/v1/analyze/url/route.ts` -> `orchestrateAnalysis()` | **Already Implemented** |
| **Unit & SSRF Security Tests** | `tests/unit/url-check.test.ts` | **Already Implemented** |
| **Component + `axe-core` UI Spec** | `tests/unit/url-checker-form.test.tsx` | **Added in Prompt 61** |
