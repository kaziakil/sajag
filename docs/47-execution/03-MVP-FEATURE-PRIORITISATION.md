# 03 — MVP Feature Prioritisation (Prompt 56)

**Work Package:** `ST06-PH13-WP01`  
**Framework:** MoSCoW (`Must Have`, `Should Have`, `Could Have`, `Won't Have for MVP`) mapped against `v1.0.0-rc.1` implementation status.

---

## 1. Prioritisation Matrix

| ID | Feature / Capability | Priority | Codebase Status (`v1.0.0-rc.1`) | Remaining Pre-Launch Action |
|---|---|---|---|---|
| **F-01** | Bangla-first suspicious text, URL, phone & MFS check UI | **Must Have** | Implemented | Mobile viewport QA on live staging |
| **F-02** | 4-verdict fusion engine (`Safe`, `Suspicious`, `High Risk`, `Insufficient Evidence`) | **Must Have** | Implemented & unit-tested | Phase B pilot calibration & threshold review |
| **F-03** | Plain-Bangla explanation & *"What to do next"* action cards | **Must Have** | Implemented | Pilot comprehension validation |
| **F-04** | PII/OTP/PIN redaction & privacy-preserving logging | **Must Have** | Implemented | External pentest verification |
| **F-05** | Upstash Redis rate limiting & abuse protection | **Must Have** | Implemented (adapter) | `DEC-012` Upstash provisioning & load verification |
| **F-06** | Community scam report submission & admin moderation queue | **Must Have** | Implemented | Seed moderator accounts in staging |
| **F-07** | Neon PostgreSQL persistence + Drizzle migrations | **Must Have** | Schema & migrations ready | `DEC-012` Neon provisioning & migration run |
| **F-08** | Public Bangla scam awareness guides & emergency helplines | **Must Have** | Implemented | Final copy & helpline verification |
| **F-09** | Better Auth user dashboard (history & report tracking) | **Should Have** | Implemented | `DEC-012` Better Auth secret & smoke test |
| **F-10** | Android Share-to-Check companion (`android-app/`) | **Should Have** | Implemented (`5/5` tests) | EAS `.apk` build + physical device QA |
| **F-11** | Partner Threat-Intel Sandbox API (`/intel`, API key auth) | **Should Have** | Implemented | Issue pilot partner test keys |
| **F-12** | SRE health/ops telemetry & Impact M&E metrics | **Should Have** | Implemented | Connect uptime alerts in staging |
| **F-13** | Screenshot OCR / image-based scam check | **Could Have** | Deferred / experimental | Hold until post-launch Phase 1.1 unless trivial |
| **F-14** | Direct bank/MFS API integration & telecom blocking | **Won't Have (MVP)** | Out of scope | Deferred to Phase 2–3 |

---

## 2. Prioritisation Rules for Remaining Execution

1. **No `Could Have` work before `Must Have` gates pass:** All engineering bandwidth goes to `DEC-012` provisioning, staging verification, Android `.apk` device QA, security audit fixes, and Phase B pilot feedback.
2. **Defect Triage Rule:** Only **P0 (security/privacy/outage)** and **P1 (broken core check/report flow or severe Bangla UX failure)** defects block Gate G4 launch. P2/P3 polish items roll into `v1.0.1`.
