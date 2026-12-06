# SAJAG (সজাগ) — User Journeys & Product Workflows

**Date:** 2026-12-06

---

## Summary of 6 Core MVP Journeys

| Journey | Entry Point | Core Flow & System Behaviour | Error / Alt States | Privacy & A11y | Success Criteria |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **J1: Check Suspicious Message** | `/` (Home / Check tab) | Paste text → Zod validate → in-memory OTP/PIN redaction → Stage A rules/allowlists → 4-verdict card + `reason_code`s + action steps + optional feedback | Empty input, >2,000 chars, rate-limit `429`, degraded intel → `Can't tell` | Zero login; zero raw logging; keyboard/SR accessible | Check completed in <30s; user understands verdict & limits |
| **J2: Check Suspicious URL** | `/` URL tab or input | Paste URL → normalise & validate scheme → reputation-first lexical/allowlist/PhishTank check → verdict + domain indicators + warning | Malformed URL, unsupported scheme, feed timeout (never defaults to clean) | Never executes untrusted URL in browser or main server | Lookalike/known phishing flagged clearly |
| **J3: Report Suspected Scam** | `/report` or post-check CTA | Select category → paste redacted details → explicit OTP/PIN warning + opt-in consent notice → submit → enters `user_reported` moderation queue → acknowledgement | Missing consent, rate-limit, duplicate hint | Separate consent; auto PII redaction before queue | Enters queue without exposing reporter PII |
| **J4: Search Threat Intel** *(Phase 3 / Post-MVP)* | `/intelligence` | Search verified domain/pattern → view verification status (`verified`/`disputed`/`expired`), evidence, last-reviewed date & appeal link | No match → *"Absence from directory does not mean Safe"* | Never displays unverified user reports | Users distinguish verified vs unverified |
| **J5: Post-Interaction Recovery** | `/learn/help` or verdict CTA | User selects situation (shared OTP, sent money, clicked link, installed APK) → calm, non-judgmental immediate steps + official helplines (`16247`, `16167`, `16236`, `999`, CID, PCSW, `scamcheck.gov.bd`) | Offline/static fallback page | Plain Bangla; explicitly states SAJAG cannot reverse transactions | User reaches official freeze/reporting channel fast |
| **J6: Admin Moderation** | `/admin` (MFA + RBAC) | Sign in → view `user_reported` queue → inspect redacted evidence & duplicates → approve (`verified`), reject, mark `disputed`, or expire → immutable audit log | Concurrent edit conflict; session timeout | Mandatory MFA; all actions logged with actor & timestamp | Zero unreviewed items published |
