# SAJAG (সজাগ) — Functional Specification Decision Brief

**Date:** 2026-12-06  
**Prepared For:** Project Owner  
**Recommendation:** **CONDITIONAL GO**

---

## 1. Specification Summary
- **Functional Requirements:** 11 core `FR-*` specs across 10 modules (`A–J`).
- **User Stories & Acceptance Criteria:** 12 core `US-*` stories & 14 testable Given–When–Then `AC-*` items.
- **Business Rules:** 12 strict `BR-*` rules (including `"Safe"` prohibition, OTP masking, `user_reported` non-publication, and missing-intel non-safety).
- **Development Backlog:** 14 Epics broken into 22 focused, independently testable `TASK-*` items.

---

## 2. Unresolved Decisions & Conditions Requiring Owner Approval

1. **`DISC-01` / `F-08` (Threat-Intelligence Directory in MVP?):** Confirm whether `/intelligence` (strictly verified domains & scam patterns only, zero unverified phone numbers) ships in **Phase 3 MVP** or is deferred to **Horizon 2** (`DEC-015`).
2. **Pre-Implementation Spikes (`ST02-PH01-WP04`):** Approve running the Better Auth (`DEC-006`) and Neon/Vercel region (`DEC-011`) compatibility spikes before Phase 1 database/auth coding.
3. **Legal Counsel Sign-Off:** Required before Phase 3/4 collects real user reports (`Gate B`).

**Recommendation:** **CONDITIONAL GO** to proceed to **Stage 3/4 Detailed Technical & Database Schema Design (`Gate G1`)** once `DISC-01` (`F-08`) is confirmed.
