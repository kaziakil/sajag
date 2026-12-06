# SAJAG (সজাগ) — User Requirements Catalogue

**Date:** 2026-12-06  
**Location:** `docs/03-product-requirements/USER_REQUIREMENTS_CATALOGUE.md`  
**Status:** Provisional (Derived from Stage 2 Desk Research; pending Gate G0 field validation & Gate G1 PRD lock)

---

## 1. Feature Evaluation & MoSCoW Prioritisation

| Feature | User Problem Addressed | Target Segment | Value | Evidence | Complexity | Privacy / Security Note | MoSCoW Priority | Validation Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Text / message checker** | Cannot tell if SMS/chat is MFS/job scam | All MVP (`PER-P1`–`P3`) | High | Strong | Medium | No raw retention by default; no log leaks | **Must have** | Desk-validated; UX needs test |
| **2. URL checker** | Cannot tell if link is phishing/APK | All MVP | High | Strong | High (SSRF) | Must run in SSRF-isolated fetcher | **Must have** | Desk-validated |
| **3. Bangla / Banglish / English analysis** | Tools miss local Bangla/Banglish lures | All MVP | High | Strong | Medium | Redact PII before secondary use | **Must have** | Needs Banglish corpus test |
| **4. Explanations & recommended actions** | Users need clear *why* & *what next* | All MVP | High | Strong | Low–Med | Never use `"Safe"`; always state limitations | **Must have** | Needs verdict comprehension test |
| **5. Privacy-first scam reporting** | 88% avoid reporting; need safe warning flow | All MVP | Med–High | Moderate | Medium | PII redaction + human moderation required | **Should have** | Needs trust validation (`HYP-003`) |
| **6. Awareness & education centre** | Need official helpline numbers & scam guides | All MVP | Medium | Strong | Low | Verified official numbers (`16247`, `16167`, `16236`, `999`) | **Should have** | Desk-validated |
| **7. Android share-to-check (PWA / Share Target)** | Copy-pasting during urgency is slow | Mobile MFS users | High | Hypothesis (`HYP-001`) | Low–Med | Client-side text handoff only | **Could have** | Unvalidated (`HYP-001`) |
| **8. Screenshot upload & OCR** | Chat screenshots are common | `PER-S2`, `PER-P1` | Medium | Moderate | High | High PII/photo leak risk; `scamcheck.gov.bd` already has OCR | **Won't have (Initial)** | Deferred (`DEC-015`) |
| **9. Phone-number intelligence** | Impersonation calls from personal numbers | `PER-P1` | High | Strong | High | High defamation/false-positive risk | **Won't have (Initial)** | Deferred (`DEC-015`) |
| **10. Verified threat-intel directory** | Browse known scam domains/pages | `PER-P2`, `PER-S1` | Medium | Moderate | High | Legal defamation & moderation SLA burden | **Won't have (Initial)** | Deferred (Horizon 2) |
| **11. User accounts (public)** | Saved settings / personalised access | Optional | Low for MVP | Weak | Medium | Must **not** gate basic scam checking | **Won't have (Initial)** | Admin/mod RBAC only |
| **12. Checking history** | Revisit past checks | Repeat users | Low–Med | Weak | Medium | Conflicts with no-raw-retention privacy default | **Won't have (Initial)** | Deferred |
| **13. Family / guardian support** | Help parents check messages | `PER-S2` | Medium | Hypothesis | Medium | Shareable summary card suffices for MVP | **Won't have (Initial)** | Deferred |
| **14. Institutional API** | Real-time feeds for banks/MFS/telcos | `PER-I1` | High (H3) | Strong (`EVD-002`) | High | Requires MoUs, SLAs & legal clearance | **Won't have (Initial)** | Deferred (Horizon 3) |
| **15. Institutional dashboard** | Manage institutional alerts & intel | `PER-I1` | High (H3) | Moderate | High | Requires RBAC, audit & contracts | **Won't have (Initial)** | Deferred (Horizon 3) |

---

## 2. Non-Functional Requirements (MVP Baseline)

- **Performance:** LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 on mid/low-tier Android devices over mobile data.
- **Accessibility:** WCAG 2.2 AA (`axe-core` verified), full keyboard navigation, ≥ 4.5:1 contrast, clean Bengali conjunct rendering.
- **Security & Privacy:** Zod validation on all `/api/v1/` inputs; Upstash Redis rate limiting; SSRF-isolated URL fetching; zero raw submission logging; never request OTP/PIN/passwords.

---

## 3. Actionable User Stories & Acceptance Criteria

### A. Checking & Analysis
- **US-01:** *As an MFS user, I want to paste a suspicious Bangla, Banglish, or English SMS without creating an account, so that I can check for fraud signs in seconds.*
  - **Acceptance Criteria:**
    1. Checker is accessible on `/` with zero login gate.
    2. Accepts Bangla Unicode, Banglish, and English up to a validated max length.
    3. Rejects empty/whitespace-only inputs with a clear inline message.
    4. Displays loading state while analysing and handles network/rate-limit errors gracefully.
- **US-02:** *As a smartphone user, I want to check an unfamiliar URL before tapping it, so that I can avoid phishing or malicious APK downloads.*
  - **Acceptance Criteria:**
    1. Accepts `http://` and `https://` URLs; validates format at boundary.
    2. Inspects URL via SSRF-isolated service (no internal IP/metadata access).
    3. Never executes untrusted page scripts on the user's browser.

### B. Results & Explanations
- **US-03:** *As a user checking a suspicious message, I want to see one of four clear verdicts (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`) with plain-language reasons and limitations, so that I know what to do next without false confidence.*
  - **Acceptance Criteria:**
    1. Verdict is strictly one of the 4 approved outcomes; `"Safe"` never appears.
    2. Displays at least one plain-language explanation/indicator (or reason for uncertainty in `Can't tell`).
    3. `No red flags found` explicitly states that it does not guarantee legitimacy.
    4. Includes actionable next steps (e.g., never share OTP/PIN; official MFS/police numbers).

### C. Reporting & Feedback
- **US-04:** *As a user who encountered a scam, I want to submit a redacted report for human review, so that others can be warned without exposing my personal information.*
  - **Acceptance Criteria:**
    1. Clearly informs user before submission about consent and PII redaction.
    2. Automatically strips/redacts phone numbers/account patterns before secondary storage.
    3. Enters a **Suspected/Reported** moderation queue—never published publicly without human review.

### D. Threat Intelligence *(Horizon 2/3 — Deferred)*
- **US-05:** *As a moderator, I want to review, verify, or reject reported scam indicators with an audit trail, so that false accusations are prevented.*

### E. Awareness & Education
- **US-06:** *As a user under pressure, I want quick access to verified official helplines (`16247`, `16167`, `16236`, `999`, CID, PCSW, `scamcheck.gov.bd`), so that I can freeze my account or report immediately if scammed.*

### F. Account & History *(Admin/Moderator Only in MVP)*
- **US-07:** *As an administrator/moderator, I want role-based authenticated access to the moderation queue, so that unverified users cannot alter threat intelligence.*

### G. Accessibility & Privacy
- **US-08:** *As a mobile user on a budget Android phone, I want readable Bangla text, keyboard/screen-reader support, and assurance that my OTP/PIN is never requested, so that I can use SAJAG safely.*
