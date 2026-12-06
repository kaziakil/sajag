# SAJAG (সজাগ) — User Behaviour, Language, Accessibility & Trust Analysis

**Date:** 2026-12-06  
**Status:** Desk-Research Synthesis (Hypotheses clearly separated from verified evidence)

---

## 1. User Behaviour & Decision-Making Under Pressure

### A. Trust Formation
- **Authority & Brand Impersonation:** Scammers mimic bKash/Nagad, Bangladesh Bank, courier brands, and police (`EVD-003`, CID reports) using familiar logos, official-sounding Bangla/English templates, and caller confidence.
- **Urgency & Emotional Hijacking:** Threats of account suspension or time-limited job/prize offers narrow attention, pushing users to act before verifying.
- **Reciprocity Trap:** In Telegram/job scams, small initial payouts create misplaced trust before large deposits are demanded (`EVD-004` / CID cases).

### B. Verification Behaviour & Adoption Barriers
- **Current Habits:** Users mostly rely on intuition, asking family/friends, or searching Facebook/Google; only 12% of sampled victims seek formal legal recourse (`EVD-007`).
- **Key Adoption Barriers:**
  1. **30-Second Friction (`HYP-001`):** During a live call, opening a browser and pasting text feels slow.
  2. **Language & Jargon:** English-only or overly technical security terms ("TLS", "heuristic", "phishing vector") confuse everyday users.
  3. **Stigma & Privacy Fear:** Fear of blame or exposing personal financial messages (`EVD-007`).
  4. **False Alarms:** If a checker flags legitimate MFS/bank SMS as scams, users quickly abandon it.

### C. Non-Judgmental Behavioural Interventions
- Provide **immediate, single-screen paste-and-check** with zero login friction.
- Use **calm, respectful Bangla** that never blames victims (*"প্রতারকরা প্রায়ই এভাবে তাড়াহুড়ো তৈরি করে"* rather than *"You fell for an obvious trick"*).
- Pair every verdict with **concrete next steps** (e.g., *"Do not share your OTP/PIN. Call official helpline 16247 directly."*).

---

## 2. Language, Accessibility & Cultural Requirements (MVP)

| Area | MVP Requirement | Rationale |
| :--- | :--- | :--- |
| **Scripts & Languages** | Support **Standard Bangla**, **Banglish** (romanised Bengali), **English**, and **mixed Bangla–English** inputs. | Real Bangladesh SMS/WhatsApp/Facebook scams mix all three. |
| **Typography & Layout** | `Noto Sans Bengali` + `Inter`, ≥ 16px body, `line-height: 1.65`, clean conjunct rendering. | Prevents clipped vowel signs and eye strain on small Android screens. |
| **Low-End Device & Network** | Server-rendered pages, minimal client JS, fast First/Largest Contentful Paint (LCP ≤ 2.5s). | Essential for budget Android phones and variable mobile data. |
| **Accessibility** | WCAG 2.2 AA: keyboard navigation, semantic landmarks, ≥ 4.5:1 contrast, screen-reader labels. | Ensures inclusive access for all users. |
| **Cultural Tone** | Plain, empathetic, non-technical Bangla/English; never translate jargon literally. | Builds comprehension without intimidating users. |

---

## 3. Trust, Privacy & Verdict Comprehension

- **Privacy Expectations:** Never ask for OTPs, PINs, or passwords; do not retain raw user-submitted messages by default; redact phone numbers/account IDs before any secondary intelligence use; clearly disclose who operates SAJAG and how verdicts are generated.
- **Verdict Model Validation Required:** Preserve the exact four verdicts:
  1. **Likely scam** (সম্ভাব্য প্রতারণা)
  2. **Suspicious** (সন্দেহজনক)
  3. **No red flags found** (কোনো ঝুঁকির লক্ষণ পাওয়া যায়নি — *এটি শতভাগ নিরাপদ হওয়ার নিশ্চয়তা নয়*)
  4. **Can't tell** (নিশ্চিত হওয়া যাচ্ছে না)
- **Rule:** Never use `"Safe"`. Usability testing in Stage 2 Phase 2 must verify whether users understand that `"No red flags found"` does **not** guarantee legitimacy.
