# SAJAG — UX Philosophy & Experience Principles

| Field | Value |
| --- | --- |
| **Document ID** | `UX-01` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Core Promise** | *"Before you send money or share a code, check it here."* |
| **Language Baseline** | Bangla-first (`bn` default) with instant English (`en`) toggle; supports Bangla, Banglish, English, and mixed-script inputs |

---

## 1. Purpose

This document defines the user-experience philosophy, core design principles, emotional posture, and non-negotiable UX boundaries for **SAJAG (সজাগ)**. Every screen, interaction, copy string, error state, and moderation tool must satisfy these principles.

---

## 2. The Core Moment of Use

SAJAG is designed for a **high-stress, time-sensitive hesitation moment**:
- A user has just received an SMS, WhatsApp message, Facebook link, or phone call claiming their bKash/Nagad/Rocket account is blocked, a parcel is waiting, a job offer is expiring, or an OTP/PIN is needed.
- They are often on a mid-range Android phone over 3G/4G mobile data, distracted, anxious, or being pressured by a caller to act immediately.
- They do not want to read a cybersecurity essay, create an account, or decipher technical jargon. They need a **calm, clear, evidence-based pause button** in under 10 seconds.

---

## 3. Core UX Philosophy

1. **Calm Authority, Never Panic:** Fear-mongering alarms, flashing red sirens, or shaming language ("You almost got scammed!") erode trust and cause users to abandon or freeze. SAJAG uses steady, respectful, protective language.
2. **Empowerment Over Blind Obedience:** SAJAG never commands *"Do not click"* without explaining *why*. Showing 2–4 plain-Bangla reasons builds long-term scam literacy.
3. **Zero-Friction Anonymous Checking:** No login, no registration, no phone verification, and no app install are ever required to check a message or URL (`DEC-015`).
4. **Honesty About Uncertainty:** SAJAG uses **four calibrated verdicts only**: `Likely scam`, `Suspicious`, `No red flags found`, and `Can't tell`. It **never** outputs `"Safe"`, `"100% Real"`, or raw percentage scores (`DEC-017`).
5. **Privacy-Respecting By Default:** Users are warned not to paste their own PIN, OTP, NID, or passwords, and sensitive tokens are masked client-side and server-side before analysis or storage.

---

## 4. Eight Experience Principles

| # | Principle | Operational Meaning in SAJAG | Anti-Pattern to Reject |
| --- | --- | --- | --- |
| **P1** | **Pause Before Action** | Make the primary check box immediately usable above the fold on mobile; deliver first verdict feedback fast (`≤ 2.5s` LCP, clear progress state). | Multi-page onboarding, marketing hero banners pushing the check box below the fold. |
| **P2** | **Bangla-First, Real-Life Language** | Default UI in natural everyday Bangladeshi Bangla (`bn`), written at Grade 6–8 readability, supporting Bangla, Banglish, English, and mixed inputs seamlessly. | Literal English-to-Bangla translations, stiff academic Bangla, or English-only technical terms. |
| **P3** | **Evidence-First Verdicts** | Lead with the verdict badge, one-sentence plain-language summary, 2–4 concrete observed signals ("Why we flagged this"), and numbered next steps. | Opaque risk scores (`87%`), uncontextualised ML labels, or walls of text. |
| **P4** | **Honest Limits** | `No red flags found` explicitly reminds users that new scams can still be missed; `Can't tell` explains what is missing and how to stay cautious. | Calling any check `"Safe"`, `"Verified Safe"`, or `"Guaranteed Legitimate"`. |
| **P5** | **Dignity & Non-Blame** | Treat every user—whether checking a suspicious link or reporting a loss—with respect. Never imply gullibility. | Condescending warnings or blaming victims in reporting flows. |
| **P6** | **Mobile & Low-Bandwidth First** | Single-column mobile layout (`360px` baseline), minimal JS, zero heavy media on critical path, `44×44px` minimum touch targets. | Desktop-only tables, hover-dependent interactions, heavy animation bundles. |
| **P7** | **Accessible to Everyone** | WCAG 2.2 AA compliance, `Noto Sans Bengali` ≥ `16px` (`1.65` line height), colour + icon + text redundancy for every state. | Colour-only risk indicators, tiny Bengali fonts, unlabeled icon buttons. |
| **P8** | **Safety Over Virality** | Community reporting and shared scam alerts protect victims' privacy (no unverified accusations, no leaked victim PII or personal phone numbers). | Public "name and shame" feeds of unverified phone numbers or raw user messages. |

---

## 5. UX Governance Guardrails

- **Cross-Document Alignment:** All UI patterns and typography rules must remain consistent with [TYPOGRAPHY_AND_LANGUAGE_FOUNDATION.md](file:///Users/kazi/Projects/SAJAG/docs/05-brand-and-design/TYPOGRAPHY_AND_LANGUAGE_FOUNDATION.md), [DESIGN_SYSTEM_FOUNDATION.md](file:///Users/kazi/Projects/SAJAG/docs/05-brand-and-design/DESIGN_SYSTEM_FOUNDATION.md), and [UX_AND_INTERFACE_REQUIREMENTS.md](file:///Users/kazi/Projects/SAJAG/docs/03-product-requirements/UX_AND_INTERFACE_REQUIREMENTS.md).
- **Verdict Integrity:** Any copy, badge, icon, or notification implying `"Safe"` or raw probability percentages is a release-blocking UX defect.
- **No Unapproved Scope:** Account walls, live crowdsourced phone directories, or real-time SMS interception must not be added to MVP UX specs.
