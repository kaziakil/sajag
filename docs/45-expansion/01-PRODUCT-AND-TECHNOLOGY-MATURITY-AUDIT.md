# 01 — Product and Technology Maturity Audit (`ST06-PH11-WP01`)

| Capability | Maturity Classification | Repo Evidence |
|---|---|---|
| Public Message/URL Checker & 4-Verdict Engine | **Pilot-Ready** | `src/server/analysis/`, `rules-1.0.0`, `fusion-1.0.0`, `111/111` tests |
| Reporting, Admin Moderation & Threat Intel | **Pilot-Ready (In-Memory Fallback)** | `src/server/reporting/`, `src/server/intelligence/`, `src/server/admin/` |
| Awareness Centre (`/learn/*`, quizzes, glossary, FAQ) | **Pilot-Ready** | `src/server/awareness/`, `GET /api/v1/awareness` |
| User Dashboard (`/dashboard/*`) | **Implemented (Not Validated in Live DB)** | `src/server/dashboard/`, pending `DEC-012` DB/Auth |
| Android App (`android-app/` Share-to-Check) | **Implemented (Pending `.apk` & Device QA)** | `android-app/`, `5/5` Vitest, pending EAS build |
| ML Classification (`ml/`, TF-IDF baselines) | **Prototype Only (Fail-Safe Disabled)** | `ds-0.1.0-synthetic` (`16` eval samples) |
| Partner Sandbox (`partner-sandbox.ts`) | **Prototype Only** | Synthetic sandbox; production partner APIs proposed |
| Screenshot OCR, Voice AI, Browser Extension | **Designed / Deferred (Not Implemented)** | Explicitly deferred post-MVP |
