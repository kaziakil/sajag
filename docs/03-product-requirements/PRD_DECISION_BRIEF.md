# SAJAG (সজাগ) — PRD Decision Brief (Gate G1 Preparation)

**Date:** 2026-12-06  
**Prepared For:** Project Owner  
**Recommendation:** **CONDITIONAL GO**

---

## 1. Key Product Decisions Summary

- **Platform:** Single responsive Next.js PWA on Vercel (Bangla UI default + English toggle; Android Web Share Target in Phase 6).
- **Authentication:** **Anonymous-first** for all public consumers (`Option A`); **Better Auth RBAC + MFA** strictly for moderators/admins.
- **MVP Core:** Message checker (Bangla/Banglish/English), reputation-first static URL checker, Stage A rules + allowlists + PhishTank, 4-verdict `reason_code` explanations (never `"Safe"`), recovery help, decision-change feedback, and consent-gated reporting + moderation.

---

## 2. Decisions Requiring Project-Owner Approval (Gate G1)

1. **MVP Scope Approval:** Confirm Must-Have vs Should-Have boundaries (`PRODUCT_SCOPE_AND_RELEASE_BOUNDARIES.md`), and specifically confirm whether **a limited verified-domain/pattern intelligence directory (`F-08`)** ships in Phase 3 MVP or is deferred to Horizon 2 alongside phone directories (`DEC-015`).
2. **Pre-Implementation Conditions (`CONDITIONAL GO`):**
   - Complete **Stage 2 Field Validation (`EXP-A/B/C`)** (or formally waive/adjust scope based on owner risk tolerance).
   - Complete **Technical Compatibility Spikes (`ST02-PH01-WP04`)** (`DEC-006` Better Auth, `DEC-008` ML/URL host, `DEC-011` region).
   - Initiate **Bangladesh Legal Counsel Review (`LEGAL_REVIEW_QUESTIONS.md`)** prior to Gate B (Closed Pilot).
