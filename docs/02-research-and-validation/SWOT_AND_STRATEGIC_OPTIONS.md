# SAJAG (সজাগ) — SWOT Analysis & Strategic Options

**Date:** 2026-12-06

---

## 1. SAJAG SWOT Analysis

### Strengths
- **Bangla & Banglish MFS Focus:** Purpose-built for local MFS/OTP/job/task lures rather than retrofitted global English rules **[E/H]**.
- **Strict 4-Verdict & Privacy-First Design:** No `"Safe"` label, zero login friction, no raw message retention, and deterministic + evidence-backed architecture **[Approved Baseline]**.
- **Modern Lean Stack:** Next.js App Router + Neon + Upstash keeps early operating overhead low **[E]**.

### Weaknesses
- **No Existing User Base or Brand Trust:** Unfamiliar third-party checker must earn user confidence from scratch **[E]**.
- **No Labelled Scam Corpus Yet:** Lacks a large, verified Banglish/Bangla training/evaluation dataset until Stage 2/3 corpus collection **[E]**.
- **No Telco/MFS Real-Time Call Interception:** Web app cannot intercept live phone calls (`Journey 4` boundary) **[E]**.

### Opportunities
- **>91% Unrecovered MFS Loss Gap:** High urgency for *pre-action* checking before cash-out (`EVD-002`) **[E]**.
- **88% Non-Reporting Gap:** Privacy-minimising checking + gentle routing can reach users avoiding formal portals (`EVD-007`) **[H]**.
- **Complementary Ecosystem Role:** Coexisting with `scamcheck.gov.bd` and routing to official helplines builds institutional goodwill **[H]**.

### Threats
- **Government Portal Overlap (`scamcheck.gov.bd`):** ScamCheck already offers URL/text/OCR checking; if it upgrades Banglish/UX, SAJAG's gap narrows **[E]**.
- **Platform Encroachment:** Google Messages on-device scam AI and Truecaller Scam Checker expanding Bangla/BD coverage **[E]**.
- **Legal & Defamation Risk:** *Personal Data Protection Ordinance, 2025* compliance and defamation liability from false positives **[E]**.

---

## 2. Strategic Options Comparison

| Criterion | Option A: Standalone Consumer Platform | Option B: Complementary Public-Service Layer | Option C: Consumer MVP → Institutional Intel (Staged) |
| :--- | :--- | :--- | :--- |
| **Core Model** | Independent public checker & awareness site | Consumer UX complementing `scamcheck.gov.bd` without institutional APIs | Focused complementary consumer MVP (H1), evolving to verified institutional intel (H3) |
| **Avoids ScamCheck Duplication** | Moderate | **High** | **High** |
| **Adoption & Trust Feasibility** | Moderate (must build brand alone) | Moderate–High | Moderate–High |
| **Long-Term Sustainability** | Low–Moderate (consumer WTP is weak) | Low–Moderate (grant/public-interest dependent) | **High** (B2B/institutional value if accuracy proven) |
| **MVP Complexity & Risk** | Low–Medium | Low–Medium | **Low–Medium** (if H3 is strictly deferred) |

### Recommendation: **Option C (Staged: Complementary Consumer MVP → Institutional Intelligence)**
- **Why:** Option A ignores `scamcheck.gov.bd` and struggles with long-term consumer monetisation; Option B caps long-term sustainability on grants alone. **Option C** captures the best of Option B in Horizon 1 (zero duplication of OCR, complementary routing to `scamcheck.gov.bd`/MFS helplines, low MVP complexity) while preserving the Horizon 3 path to institutional threat-intelligence feeds once precision and legal compliance are proven.
