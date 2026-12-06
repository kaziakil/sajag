# SAJAG (সজাগ) — Research Hypotheses, Field Proposal & Legal Questions

**Date:** 2026-12-06  
**Work Packages:** `ST02-PH01-WP01`, `ST02-PH01-WP02`, `ST02-PH01-WP03`

---

## 1. Research Hypotheses & Validation Backlog

### Table E — Research Hypotheses

| ID | Hypothesis | Supporting Evidence | Confidence | Validation Method | Decision Affected |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **HYP-001** | Everyday MFS users will pause to check a suspicious SMS/link on a web tool during the 30-second decision window before sending money or sharing an OTP. | BB >91% unrecovered loss shows post-hoc failure, not pre-action behaviour. | **Low–Medium** | User interviews & usability prototype testing | Core UX & distribution strategy (web vs WhatsApp/Messenger bot) |
| **HYP-002** | `scamcheck.gov.bd` has low awareness or trust gaps among everyday MFS users, or underperforms on informal Banglish/MFS scripts. | CCAF 12% reporting rate; ScamCheck metrics unpublished. | **Medium** | User survey + comparative benchmark testing | SAJAG differentiation & MVP scope |
| **HYP-003** | Users prefer a privacy-minimising independent checker (no login, no raw message retention) over government reporting portals. | CCAF 88% non-reporting & stigma findings. | **Medium** | User interviews & survey | Privacy UX & messaging |
| **HYP-004** | Online job seekers and social-commerce SMEs represent high-intent early adopters who actively seek verification tools. | CID task-scam arrests; CCAF 78.78% aged 18–30. | **Medium** | Targeted interviews with students, job seekers & F-commerce sellers | MVP launch target segment |
| **HYP-005** | Deterministic rules + curated BD threat intel can achieve high precision on common MFS/OTP/job lures without heavy LLMs. | Recurring predictable scripts (bKash/Nagad impersonation, TrxID). | **Medium–High** | Corpus evaluation in Stage 3/5 | Detection architecture & ML budget |
| **HYP-006** | Banks, MFS providers, and telcos will value curated, PII-redacted threat intelligence from an independent platform. | BFIU/BB compliance pressure & >91% unrecovered loss. | **Low–Medium** | Institutional stakeholder interviews | Horizon 3 institutional roadmap |

---

## 2. Field Research Proposal (Pending Owner Approval — Do Not Execute Without Sign-Off)

### A. User Interviews
- **Target Profile & Sample Size:** **18–24 participants** across 6 segments (3–4 each): regular MFS users, university students/young professionals (18–30), active job seekers, F-commerce/SME sellers, lower-digital-literacy/peri-urban users, and women who experienced/witnessed online harassment or fraud.
- **Recruitment:** Community/university networks and personal referrals (explicitly labelled convenience/purposive sample).
- **Privacy & Consent:** Written/verbal informed consent in Bangla; **never** ask participants to share real OTPs, PINs, or unredacted personal financial records; anonymise transcripts immediately.
- **Core Questions:** Walk through the last suspicious SMS/call/link received; what made it feel urgent or convincing; where they sought help; awareness/perception of `scamcheck.gov.bd` and MFS helplines; what would make them trust a pre-action checker.

### B. Institutional Interviews
- **Target Stakeholders (No Commitments Implied):** Representatives from 1–2 MFS/bank fraud teams, telecom security, cybersecurity practitioners (e.g., BGD e-GOV CIRT / academic researchers), and consumer-rights advocates.
- **Focus:** Current fraud-detection blind spots, data-sharing legal barriers, false-positive tolerance, and complementarity with `scamcheck.gov.bd`.

### C. Short Survey Proposal
- **Scope:** Scam exposure, channels (SMS/call/FB/Telegram), pre-action checking habits, awareness of `scamcheck.gov.bd`, trust drivers, preferred language (Bangla/Banglish/English), privacy expectations, and feature ranking.
- **Sampling Caveat:** An online/convenience survey **must not** be presented as nationally representative of Bangladesh; report demographic skews (urban/educated/youth bias) transparently.

---

## 3. Legal, Regulatory & Ethical Questions for Qualified Bangladesh Counsel

*(Note: Summarised from verified 2025–2026 ordinances/acts; **not legal advice**. Local counsel review is mandatory before collecting real user data or publishing threat indicators.)*

1. **Personal Data Protection Ordinance, 2025 (Ordinance No. 61 of 2025):**
   - Does SAJAG's transient processing of user-pasted SMS/URLs (without long-term raw storage) trigger data-controller registration, explicit consent notices, or breach-notification duties?
   - What cross-border data-transfer restrictions apply when hosting on **Vercel** and **Neon PostgreSQL** outside Bangladesh?
2. **Cyber Security Act, 2026 / Cyber Security Ordinance, 2025:**
   - What compliance obligations apply to operating a citizen-facing threat-intelligence and scam-reporting platform in Bangladesh?
   - Are there safe-harbour or mandatory-reporting rules when citizens report active cybercrime?
3. **Defamation & Intermediary Liability:**
   - What legal exposure arises if a moderated/published phone number, Facebook page, or domain is later disputed as legitimate, and what takedown/appeal SLA mitigates liability?
4. **Financial & Telecom Frameworks (*Payment and Settlement Systems Act, 2024*, BTRC Rules):**
   - Are there restrictions on displaying MFS brand names (bKash, Nagad, Rocket) in educational/impersonation warnings?
5. **Third-Party API & Data Licensing:**
   - Do external threat-intel feeds or URL-reputation APIs permit commercial/public display and automated enrichment?
