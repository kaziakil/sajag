# SAJAG — UX Implementation Backlog

| Field | Value |
| --- | --- |
| **Document ID** | `UX-21` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Alignment** | `docs/04-functional-spec/` (`TASK-*`), `SCR-01`–`SCR-10` |

---

## 1. Phase 1 — Core Anonymous Checking & Trust Baseline

| Backlog ID | Work Item | Screen(s) | Acceptance Criteria |
| --- | --- | --- | --- |
| `UX-B01` | Bilingual shell (`bn` default + `en` toggle), `Noto Sans Bengali` + `Inter` + `Geist Mono`, skip link, responsive header | Global | `lang` switches cleanly; `44×44px` tap targets; `axe-core` 0 critical violations |
| `UX-B02` | Homepage instant check workspace (`Message` / `URL` tabs, Paste/Clear, PII micro-notice, client PIN/OTP guardrail) | `SCR-01` | Above-the-fold at `360×800`; LCP `≤ 2.5s`; preserves draft on locale toggle |
| `UX-B03` | 4-Tier Verdict Card (badge + icon + Bangla/English reasons + numbered next steps + defanged URL display + micro-feedback) | `SCR-01` | Never renders `"Safe"` or `%`; URLs never clickable; focus/live-region accessible |
| `UX-B04` | Loading, timeout, offline, rate-limit (`429`), and empty states | `SCR-01` | Draft text preserved on retry; calm Bangla error copy |
| `UX-B05` | `/about` and `/privacy` plain-language trust & limits pages | `SCR-05`, `SCR-06` | Explains 4 verdicts, no-`"Safe"` rule, and PDPA 2026 data minimisation |

---

## 2. Phase 2 — Reporting, Awareness Library & Staff Moderation

| Backlog ID | Work Item | Screen(s) | Acceptance Criteria |
| --- | --- | --- | --- |
| `UX-B06` | Anonymous Scam Report form + Verdict pre-fill + Victim Emergency Action Box | `SCR-02` | Submits without login; blocks/warns on personal PII; emergency tips appear immediately when `already_affected` checked |
| `UX-B07` | Scam Awareness Library (`/learn` + `/learn/[slug]`) with category chips & redacted SMS/WhatsApp examples | `SCR-03`, `SCR-04` | Scannable Bangla cards; direct CTA back to `/` |
| `UX-B08` | Authenticated Staff Moderation Queue & Audit View | `SCR-08`–`SCR-10` | RBAC + MFA gated; redacted PII view; mandatory reason codes |

---

## 3. Phase 3 — Verified Alerts (`Should Have` / Conditional) & Validation

| Backlog ID | Work Item | Screen(s) | Acceptance Criteria |
| --- | --- | --- | --- |
| `UX-B09` | Verified Phishing Domains & Scam Pattern Alerts (`/alerts`, pending `DISC-01`) | `SCR-07` | Moderator-verified only; defanged domains; zero raw personal phone numbers |
| `UX-B10` | Execute moderated Bangla/Banglish usability testing (`UX-20`) & iterate copy | All | All 5 tasks meet pass thresholds before public launch |
