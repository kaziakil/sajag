# SAJAG (সজাগ) — Competitor Landscape Report

**Date:** 2026-12-06  
**Status:** Desk-Research Competitive Analysis (Based on verified public documentation)

---

## 1. Competitive Landscape Classification

### A. Direct Competitors
Services allowing users to check, verify, or report suspicious messages, links, or scams:
- **ScamCheck (`scamcheck.gov.bd`):** Official Government of Bangladesh portal (ICT Division / BGD e-GOV CIRT / NCSA) offering URL/text/email analysis, image OCR screening, scam database, and reporting.
- **Truecaller Scam Checker (`truecaller.com`):** Web/Android tool for checking suspicious numbers, links, or scam narratives against Truecaller's detection and global community database.
- **International Checkers (limited BD context):** ScamAdviser (domain trust scoring), Bitdefender Scamio / Link Checker.

### B. Indirect Competitors
Tools solving parts of the problem via OS, browser, or telecom layers:
- **Truecaller App (Bangladesh):** Caller ID and automated spam/SMS blocking on Android/iOS.
- **Google Security Ecosystem:** Google Safe Browsing (Chrome/Android phishing warnings), Google Messages spam/scam detection (on-device conversational detection on supported devices/regions), Android Play Protect.
- **Browser & AV Extensions:** Bitdefender TrafficLight, Norton Safe Web, Malwarebytes Browser Guard.

### C. Institutional Alternatives
- **MFS Providers (bKash `16247`, Nagad `16167`, Rocket):** Fraud awareness campaigns, official app notifications, post-incident transaction freeze/dispute support.
- **Regulators & Law Enforcement:** Bangladesh Bank CIPC (`16236`), BTRC (`100`), CID Cyber Police Centre (`01320010148`), Police Cyber Support for Women (`01320000888`), National Emergency (`999`), BGD e-GOV CIRT (`cirt.gov.bd`).

### D. Substitute Solutions
What Bangladeshi users currently do instead of using a dedicated checker:
- Ask friends, family, or workplace peers (`PER-S2`).
- Search Facebook groups or Google for a company/page name.
- Call official MFS support (often *after* money is lost, leading to >91% unrecovered funds `EVD-002`).
- Rely on personal judgement or ignore the message.
- **Assessment:** Convenient in the moment, but unreliable against novel social-engineering scripts and ineffective for link inspection.

### E. Potential Partners *(No Partnership Implied Without Formal Outreach)*
- **Government & Cyber:** BGD e-GOV CIRT / ScamCheck (`scamcheck.gov.bd`), academic cybersecurity labs.
- **Financial & Telecom:** Banks, MFS providers (bKash, Nagad, Rocket), telecom operators (for verified official-channel routing and future Horizon 3 threat-intel feeds).
- **Civil Society:** Consumer-protection groups, digital-literacy NGOs, and fact-checking organisations.

---

## 2. International Reference Lessons

| Reference Product | Model | Relevance to Bangladesh / SAJAG |
| :--- | :--- | :--- |
| **Scamwatch (Australia ACCC)** | Regulator portal for reporting, statistics & alerts (not a real-time URL/text checker). | Shows value of clear scam-type education and trend transparency, but leaves real-time pre-action checking to other layers. |
| **ScamAdviser** | Automated 0–100% domain trust score (domain age, SSL, reviews). | **Caution:** Numeric "trust scores" can create false confidence; SAJAG's 4-verdict model (never `"Safe"`) is safer. |
| **Bitdefender TrafficLight / Scamio** | Real-time browser blocking + AI scam chat checker. | Demonstrates multi-channel link/message checking UX, but lacks Bangladesh MFS/Banglish context. |
| **Have I Been Pwned (HIBP)** | Breach-exposure lookup for emails/passwords. | Distinct layer (credential leaks vs active social-engineering scams); not a direct competitor. |
