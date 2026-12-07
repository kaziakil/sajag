# SAJAG — Closed-Alpha Participation, Consent, Field Validation & Incident Framework

**Status:** Prepared — **Stage B Must Not Begin Until Stage A Passes & Owner Authorizes Onboarding**  
**Last Updated:** `2026-12-07`

---

## 1. Closed-Alpha Scope (WP 9)
- **Core Promise Validated:** *"Before you send money or share a code, check it here."*
- **In Scope:** Message checking (Bangla, Banglish, English), URL checking, 4-category verdicts with evidence & next steps, scam reporting, and voluntary feedback.
- **Out of Scope for Alpha:** Screenshot OCR, supervised ML auto-decisions, call blocking, transaction monitoring, and production institutional integrations.

---

## 2. Participant Eligibility, Consent & Withdrawal (WP 10)
- **Eligibility:** Small, owner-approved adult cohort (`18+`) in Bangladesh using Bangla/Banglish/English digital communications. No public recruitment or invitations without explicit Owner authorization.
- **Plain-Language Participant Consent Disclosure (Summary):**
  1. **What SAJAG Does:** Analyzes suspicious messages/links for known scam patterns and provides educational guidance.
  2. **What SAJAG Does Not Do:** SAJAG **cannot guarantee safety**. *"No red flags found"* does **not** mean a message or link is safe; verdicts can be wrong.
  3. **Do Not Submit Secrets:** Never submit OTPs, PINs, passwords, NID numbers, or bank credentials.
  4. **Data Handling:** Check inputs are analyzed ephemerally and **never** stored raw in `analysis_records`. Optional research contribution requires explicit opt-in consent and never auto-trains ML models.
  5. **Withdrawal:** Participants may withdraw at any time and request deletion via `/dashboard/settings` (`/api/v1/dashboard/data/delete`).

---

## 3. Pilot Measurement & Field-Validation Plan (WP 11–13)
- **Zero-PII Instrumentation (`src/server/impact/metrics.ts`):** Automatically records `check_completed` (`inputType`, `language`, `verdict`), `feedback_submitted` (`decisionOutcome`, `helpful`), and `report_submitted` to `analytics_events` with zero raw text or URLs.
- **North-Star Metric:** Checks where users report `decisionOutcome` as `"changed"` or `"confirmed"`.
- **Field Validation:** Structured questionnaires assessing verdict clarity, uncertainty comprehension (`cant_tell` vs `no_red_flags_found`), Bangla/Banglish naturalness, and usability friction. Small convenience samples will **not** be reported as statistically representative.
- **Detection-Quality Monitoring:** Human review of flagged false positives (`helpful: false`) and `"cant_tell"` surges (`>25%` alert in `telemetry.ts`); no silent rule/model changes without version tracking and regression tests.

---

## 4. Alpha Support, Escalation & Suspension Runbook (WP 14)
- **Severity 1 (Critical Safety / Privacy / Data Exposure):** Immediately suspend alpha invitations, disable affected endpoint or roll back Vercel deployment, preserve audit logs, notify Owner, and follow incident response runbook.
- **Severity 2 (Detection Error / False Negative Causing Harm):** Log in defect register, review rule/indicator provenance, deploy versioned fix after regression test.
- **Severity 3 (Usability / Wording / Latency):** Triage in weekly cohort review.
