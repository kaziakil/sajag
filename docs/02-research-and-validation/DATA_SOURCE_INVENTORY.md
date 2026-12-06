# SAJAG (সজাগ) — Data Source Inventory

**Access Date:** 2026-12-06  
**Suitability Scale:** `High suitability` | `Conditional suitability` | `Low suitability` | `Unverified`  
*(No source is classified as approved merely because it is publicly accessible.)*

| Source Name | Category | Geography & Languages | Data Types & Legitimate Examples? | License / Commercial Terms | Limitations & PII Risk | Suitability |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`shariul-islam/bengali-sms-smishing-dataset`** (Hugging Face) | Academic / Open Dataset | Bangladesh; Bangla, Banglish, EN, Code-mixed | >7,000 SMS (smishing, promo, normal — includes legitimate samples) | Verify exact repo license (`CC BY` vs `CC BY-NC 4.0`) before commercial H3 use | Potential synthetic/curated bias; verify PII absence | **Conditional suitability** (High for Stage 2–5 feasibility) |
| **`BanglaPhish-2026`** (ResearchGate / GitHub) | Academic Synthetic Benchmark | Bangladesh; Bangla/English | MFS, job, govt impersonation + legitimate classes | Synthetic; check exact `CC BY` / `CC BY-NC` license | **Synthetic only** — cannot prove real-world recall | **Conditional suitability** (Testing/rules only) |
| **BGD e-GOV CIRT / `scamcheck.gov.bd` Advisories** | BD Government | Bangladesh; Bangla, EN | Public scam alerts, official verified govt domains | Public advisories (verify republication/attribution) | No bulk labeled SMS/URL dataset download | **High suitability** (for taxonomy & official domains) |
| **Bangladesh Bank / MFS Official Pages** (`bb.org.bd`, `bkash.com`, `nagad.com.bd`) | Financial / MFS | Bangladesh; Bangla, EN | Official domains, verified helpline numbers (`16247`, `16167`), fraud alerts | Public reference info | No raw SMS/fraud-log API | **High suitability** (for ground-truth brand/domain allowlists) |
| **PhishTank** (Cisco Talos) | Open Threat Intel | Global; URLs | Phishing URLs (no legitimate SMS) | Free API permitted for commercial use "as-is" (no warranty) | Global skew; registration restrictions; stale entries possible | **Conditional suitability** |
| **OpenPhish** | Threat Intel | Global; URLs | Phishing URLs | Community feed is **strictly non-commercial**; commercial requires paid tier | Misses non-URL SMS/MFS lures; paid for H3 | **Conditional suitability** |
| **URLhaus** (`abuse.ch`) | Threat Intel | Global; Malware URLs | Malware/APK distribution URLs | Free `Auth-Key` fair-use; commercial requires Spamhaus subscription | Malware-focused, not social-engineering text | **Conditional suitability** |
| **Google Safe Browsing / Web Risk** | Commercial/Platform Intel | Global; URLs | Phishing & malware URLs | Safe Browsing is **non-commercial only**; commercial requires **Web Risk API** | Cost & TOS constraints; weak on brand-new local BD SMS | **Conditional suitability** |
| **Consented User Submissions** | First-Party (Future) | Bangladesh; Bangla, Banglish, EN | Real-world scam & ambiguous messages/URLs | Explicit user consent required (*PDPO 2025*) | Requires PII redaction, moderation & spam defence | **Conditional suitability** (Core long-term asset) |
| **MFS / Bank / Telco Feeds** | Institutional (H3) | Bangladesh | Verified fraud indicators & benign templates | Requires formal MoU + DPA + BFIU/BTRC compliance | Long procurement; not available for MVP | **Unverified / H3 Only** |
