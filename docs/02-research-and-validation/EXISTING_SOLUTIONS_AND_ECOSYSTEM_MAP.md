# SAJAG (সজাগ) — Existing Solutions and Ecosystem Map

**Date:** 2026-12-06  
**Work Package:** `ST02-PH01-WP02`

---

## 1. Dedicated Analysis: ScamCheck (`scamcheck.gov.bd`)

**Organisation & Ownership:** Government of Bangladesh — associated with the ICT Division, BGD e-GOV CIRT, and National Cyber Security Agency (NCSA).  
**Primary Purpose:** Official national portal for citizens and businesses to check suspicious online content, report scams, and access cybersecurity awareness resources.

### Observed Capabilities
1. **Scam Detection Tool:** Manual submission of suspicious URLs, emails, messages, or text for AI-assisted pattern/phishing analysis.
2. **Image OCR Screening:** Upload screenshots of suspicious messages to extract text and evaluate scam patterns.
3. **Scam Database & Threat Intelligence:** Public awareness feed of trending scams and reported entities.
4. **Incident Reporting ("Report a Scam"):** Centralised form for submitting links, documents, and fraud details.
5. **Educational Resources:** Guides on phishing, 2FA, password managers, and post-scam steps (calling `999`, contacting banks).

### Strategic Implications for SAJAG
- **Do NOT compete head-on as a generic "paste URL/text" clone.** ScamCheck already occupies the official government portal niche.
- **Unverified Potential Gaps (Require Field Validation):**
  1. **Banglish & MFS Nuance:** It is unverified how accurately ScamCheck detects informal romanised Banglish, local MFS agent/OTP scripts, or fake TrxID/payment SMS.
  2. **Trust & Friction:** CCAF data shows 88% of cybercrime victims avoid official reporting; some users may prefer an independent, privacy-minimising, mobile-first checker that does not retain raw messages or require government form submission.
  3. **Verdict Transparency:** SAJAG's strict 4-verdict model (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell` — never `"Safe"`) with plain-language indicator breakdowns and limitations may offer clearer decision support.
- **Complementary Posture:** SAJAG should explicitly link confirmed victims to `scamcheck.gov.bd`, MFS freeze helplines, and Police/CID channels for formal legal action.

---

## 2. Ecosystem Comparison

### Table C — Existing Solutions Comparison

| Service | Organisation | Main Purpose | Checking Capability | Reporting Capability | BD Availability | Known Limitations |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ScamCheck** (`scamcheck.gov.bd`) | Govt of Bangladesh (ICT Div / BGD e-GOV CIRT / NCSA) | Citizen scam verification, reporting & education | Yes (URL, text, email, Image OCR) | Yes (web form) | Full | Accuracy on Banglish/MFS scripts, moderation SLA & adoption metrics unpublished |
| **MFS Helplines** (bKash `16247`, Nagad `16167`, Rocket) | Private / Postal MFS operators | Account freeze, TrxID dispute & fraud awareness | No pre-action message/URL checker | Yes (phone/app post-incident) | Full | Reactive (post-loss); >91% stolen funds remain unrecovered |
| **Bangladesh Bank CIPC** (`16236`) | Central Bank | Banking & MFS consumer grievance escalation | No | Yes (phone/email, Sun–Thu) | Full | Office-hours only; escalation channel, not real-time pre-check |
| **CID Cyber Police Centre & PCSW** (`01320010148`, `01320000888`, `999`) | Bangladesh Police | Criminal investigation & victim support | No pre-action tool | Yes (hotline, GD, online) | Full | Post-incident enforcement; high caseload (~200k CID complaints); slow resolution |
| **BTRC** (`100`) | Telecom Regulator | Telecom & SIM/harassment complaints | No content checker | Yes (phone/portal) | Full | Focused on telecom/SIM compliance, not social-engineering text/URLs |
| **BGD e-GOV CIRT** (`cirt.gov.bd`) | BCC / ICT Division | National incident response & advisories | Advisories only | Yes (cyber incidents) | Full | Institutional/technical focus, not consumer moment-of-decision UX |
| **Google Safe Browsing** | Google | Browser-level phishing & malware URL blocking | Automatic in Chrome/Android | Yes (phishing report) | Full | Misses brand-new local BD phishing domains & non-URL SMS/WhatsApp/voice scams |
| **Truecaller** | Truecaller AB | Caller ID & crowdsourced spam tagging | Phone number lookup | Yes (crowdsourced spam tag) | Full | Crowdsourced tags can be gamed/stale; no Bangla message or URL analysis |
