# SAJAG (সজাগ) — Problem Validation Decision Brief (Gate G0 Preparation)

**Date:** 2026-12-06  
**Prepared For:** Project Owner  
**Recommendation:** **CONDITIONAL GO**

---

## 1. Executive Summary: What We Know vs. What We Do Not Know

- **What We Know:** Digital financial fraud in Bangladesh is severe and growing. MFS transactions reached Tk 21.83 trillion in 2025, yet **>91% of tracked stolen MFS funds remain unrecovered** (Bangladesh Bank), and **88% of cybercrime victims do not pursue formal legal recourse** (CCAF). Meanwhile, **ScamCheck (`scamcheck.gov.bd`)** already exists as an official government portal with URL/text checking, image OCR, and scam reporting.
- **What We Do Not Know:** Whether everyday users will pause to open a standalone web app during a high-pressure 30-second scam call/SMS (`HYP-001`), why users are or aren't using `scamcheck.gov.bd` (`HYP-002`), and how the *Personal Data Protection Ordinance, 2025* regulates cross-border Vercel/Neon hosting.

---

## 2. Direct Answers to the 10 Gate Questions

1. **Is the digital scam problem in Bangladesh sufficiently evidenced?**  
   **Yes.** Official Bangladesh Bank, BFIU, CID, PCSW, and CCAF data confirm high-volume MFS fraud, <9% post-scam recovery, and widespread social-media/job/phishing losses.
2. **Which scam categories represent the strongest initial opportunity?**  
   **MFS & banking impersonation (OTP/PIN harvesting)**, **social-media account takeover lures**, **online job/Telegram task traps**, and **phishing/APK links**.
3. **Which user group should SAJAG prioritise?**  
   **Everyday MFS users and young adults/students/job seekers (18–30)**—supported by strong CCAF (78.78% aged 18–30) and Bangladesh Bank MFS exposure evidence—while designing plain Bangla UX accessible to all literacy levels.
4. **What is the most important problem SAJAG should solve first?**  
   **Moment-of-decision verification:** helping users immediately understand *why* a Bangla/Banglish/English message or link is risky and *what to do next* **before** sharing an OTP/PIN or sending money.
5. **What existing services must SAJAG complement rather than duplicate?**  
   **ScamCheck (`scamcheck.gov.bd`)**, **MFS freeze helplines (`16247`, `16167`)**, **Bangladesh Bank CIPC (`16236`)**, **BTRC (`100`)**, and **CID/PCSW (`999`, `01320010148`, `01320000888`)**. SAJAG should route confirmed/suspected victims to these official channels for account freezes and legal action.
6. **Which proposed MVP features are justified by current evidence?**  
   Bangla/Banglish/English message checking, SSRF-isolated URL checking, plain-language 4-verdict explanations (never `"Safe"`), guided next-step actions, and privacy-first moderated reporting. **Defer** screenshot OCR (already on ScamCheck; high PII risk), public phone-number directories (defamation risk), and institutional APIs to later horizons.
7. **Which assumptions remain too uncertain?**  
   Whether users will actually visit a web checker mid-scam (`HYP-001`), how `scamcheck.gov.bd` performs on Banglish/MFS scripts (`HYP-002`), and user willingness to submit suspicious messages (`HYP-003`).
8. **What must be validated through interviews or surveys?**  
   The 30-second decision-window behaviour, awareness/trust of `scamcheck.gov.bd`, preferred access channel (mobile web vs messaging share-sheet/bot), and privacy expectations.
9. **What are the most significant legal, privacy, data, and trust risks?**  
   Compliance with the *Personal Data Protection Ordinance, 2025* (cross-border hosting, consent), *Cyber Security Act, 2026*, defamation liability from public scam accusations, and PII/OTP leakage in submissions.
10. **Should the project proceed to the next research phase?**  
    **Yes — CONDITIONAL GO.**

---

## 3. Recommendation: **CONDITIONAL GO**

**Reasoning:** The underlying problem (irreversible MFS/digital fraud and low post-incident recovery) is overwhelmingly evidenced, and SAJAG's privacy-first, Bangla/Banglish-aware, 4-verdict approach addresses plausible gaps around `scamcheck.gov.bd`. However, **before locking Stage 3 architecture or building features**, the project should satisfy three conditions:

1. **Approve & Execute Lightweight Field Validation:** Run 15–20 targeted user interviews + a brief convenience survey (per the Field Research Proposal) to validate `HYP-001`–`HYP-004` and benchmark `scamcheck.gov.bd` on Banglish/MFS lures.
2. **Scope MVP Scope Adjustment:** Formally defer **Screenshot OCR**, **Public Phone Directories**, and **Institutional APIs** to Horizon 2/3 so MVP stays focused and legally safe.
3. **Initiate Local Legal Counsel Review:** Submit the 5 legal questions (especially *Personal Data Protection Ordinance, 2025* cross-border rules) to qualified Bangladesh counsel before collecting real user submissions.
