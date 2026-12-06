# SAJAG (সজাগ) — Competitor Monitoring Framework

**Date:** 2026-12-06  
**Scope:** Lightweight, manual governance process (no automated scraping/monitoring infrastructure in Stage 2).

---

## 1. Priority Competitors & Services to Track

| Tier | Entities | Focus Areas | Cadence |
| :--- | :--- | :--- | :--- |
| **Tier 1 (Direct / Domestic)** | `scamcheck.gov.bd`, BGD e-GOV CIRT, bKash/Nagad/Rocket fraud advisories | New checker features, Banglish support, OCR/DB updates, official advisories | **Monthly** |
| **Tier 2 (Ecosystem / Regional)** | Truecaller (BD & India rollouts), Google Messages Scam Detection, Google Safe Browsing / Web Risk | Regional AI rollouts in Bangladesh, API pricing/licensing changes | **Quarterly** |
| **Tier 3 (Regulatory & Intl)** | Bangladesh Bank / BFIU circulars, *Personal Data Protection Ordinance* / *Cyber Security Act* rules, ScamAdviser / Bitdefender Scamio | Compliance mandates, enforcement actions, UX benchmarks | **Quarterly / On Major News** |

---

## 2. Trusted Sources & Change-Log Format

- **Trusted Sources:** Official portals (`scamcheck.gov.bd`, `cirt.gov.bd`, `bb.org.bd`, `btrc.gov.bd`, `minlaw.gov.bd`), official product blogs (Google Security Blog, Truecaller Newsroom), and reputable BD national dailies.
- **Change-Log Entry Fields:** `Date | Entity | Change Observed | Source URL | Impact on SAJAG (Low/Med/High) | Recommended Action`.
- **Responsibility:** Reviewed by the AI agent/research lead ahead of each stage gate (`G0`–`G5`) and surfaced in `RISK_REGISTER.md` if a competitor shift threatens MVP differentiation.
