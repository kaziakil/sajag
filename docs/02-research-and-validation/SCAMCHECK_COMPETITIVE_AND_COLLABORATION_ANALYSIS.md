# SAJAG (সজাগ) — ScamCheck Deep-Dive & Collaboration Analysis

**Subject:** ScamCheck (`scamcheck.gov.bd`)  
**Date:** 2026-12-06

---

## 1. Profile & Verified Capabilities

1. **Ownership & Backing:** Government of Bangladesh — associated with the ICT Division, BGD e-GOV CIRT, and the National Cyber Security Agency (NCSA).
2. **Purpose & Audience:** Help Bangladeshi citizens and businesses identify, check, and report online scams, phishing, and fraudulent e-commerce/financial schemes.
3. **Core Capabilities:**
   - **Scam Detection Tool:** Submit suspicious URLs, emails, or text messages for AI-powered pattern analysis.
   - **Image OCR Screening:** Upload screenshots of suspicious messages to extract text and evaluate fraud patterns.
   - **Scam Database & Threat Intelligence:** Trending scam advisories and reported-scam repository.
   - **Report a Scam:** Centralised citizen reporting form.
   - **Security Resources:** Guides on 2FA, password managers, VPNs, and emergency steps (`999`, bank freeze).
4. **Languages & Categories:** Bangla and English; covers MFS scams (bKash/Nagad/Rocket), fake jobs, Ponzi/investment schemes, marketplace fraud, and digital loan scams.
5. **Unpublished / Unverified Areas:** Internal detection accuracy on informal **Banglish**, moderation SLAs, monthly active usage, and detailed data-retention policies are **not publicly documented**.

---

## 2. Overlap vs. Complementary Value

| Area | ScamCheck Coverage | SAJAG Strategic Choice |
| :--- | :--- | :--- |
| **Screenshot OCR** | Already live on `scamcheck.gov.bd` | **Do NOT duplicate in MVP** (`DEC-015`). |
| **Formal Govt Incident Reporting** | Official channel tied to CIRT/NCSA | **Route & complement**—link users to `scamcheck.gov.bd` & Police/MFS rather than competing. |
| **Banglish & Moment-of-Decision MFS UX** | Unverified; general portal UX | **Focus here**—ultra-fast, zero-login mobile-first checker tailored to Bangla/Banglish MFS & job lures. |
| **Plain-Language 4-Verdict Transparency** | AI assessment (internal logic unpublished) | **Differentiate**—show exact matched indicators, state limitations, and never use `"Safe"`. |
| **Privacy-Minimising Independent Trust** | Govt portal (where 88% of sampled victims avoid official reporting `EVD-007`) | **Differentiate**—no raw message retention by default; automatic PII redaction. |

---

## 3. Strategic Conclusion: Complement, Do Not Compete

Positioning SAJAG as a rival to `scamcheck.gov.bd` is strategically weak and risks duplicating public infrastructure. The sensible path is **complementary coexistence** (and potential future collaboration if BGD e-GOV CIRT / NCSA is receptive in Stage 2/3 stakeholder outreach):
- SAJAG serves as a **fast, privacy-first, explainable pre-action assistant** for everyday MFS/Banglish checks.
- Confirmed or high-risk cases are **explicitly guided** to official action channels (`16247`, `16167`, `16236`, `scamcheck.gov.bd`, `999`, CID, PCSW).
