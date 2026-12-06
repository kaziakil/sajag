# SAJAG (সজাগ) — Project Overview

## 1. Product Identity

- **Product Name:** SAJAG (সজাগ)
- **Product Category:** Bangla-first digital scam detection, verification, and threat-intelligence platform.
- **Primary Geography:** Bangladesh (with support for diaspora and regional Bangla/Banglish-speaking users).
- **Initial Language Support:** Bangla, Banglish (romanised Bengali), and English.

## 2. Vision, Mission & Value Proposition

- **Core Value Proposition:** *"Before you send money or share a code, check it here."*
- **Vision:** Every Bangladeshi who uses digital money can tell a scam from a legitimate request in seconds, in their own language.
- **Mission:** Build a trusted, Bangla-first scam-checking service that protects individuals at the moment of decision and gives institutions shared, verified scam intelligence.

## 3. Target Market & Primary User Problems

### Target Market
1. **Individual Digital Finance Users:** Everyday Mobile Financial Service (MFS) and banking users in Bangladesh who receive suspicious SMS, social media messages, calls, or links.
2. **Institutional Partners (Foundation Horizon):** Banks, MFS providers, telecommunications operators, e-commerce/logistics platforms, and relevant regulatory/ecosystem bodies seeking shared, verified threat intelligence.

### Primary User Problems
- **Moment-of-Decision Uncertainty:** Users receive urgent messages claiming account suspension, fake refunds, prize wins, or parcel issues and lack a fast, trustworthy way to verify them before acting.
- **Language & Script Gap:** Existing global security tools poorly understand Bangla and Banglish social engineering patterns, local MFS terminology, and Bangladesh-specific scam scripts.
- **Opaque Technical Warnings:** Conventional security warnings are overly technical and fail to explain *why* something is risky or *what to do next* in plain language.
- **Fragmented Scam Intelligence:** Victims and institutions lack a privacy-safe, moderated mechanism to report scams and share verified indicators across the ecosystem.

## 4. Initial Threat Categories

The platform is designed to accommodate (subject to refinement during Stage 2 Research and Validation):

- Phishing messages and suspicious links
- OTP and PIN harvesting attempts
- MFS and banking impersonation
- Fake refunds and payment requests
- Fake investment and employment offers
- Prize and lottery scams
- Delivery and parcel scams
- Government and institutional impersonation
- Other emerging digital financial scams

## 5. Initial Capabilities

1. **Suspicious Content Submission:** Users can submit suspicious messages or links for rapid analysis without requiring an account for basic checks (unless a validated product requirement justifies otherwise).
2. **Transparent Assessment:** Clear verdict paired with understandable indicators explaining the assessment.
3. **Actionable Guidance:** Practical, context-appropriate next steps (e.g., do not share OTP/PIN, verify via official channels, report to provider).
4. **Community Reporting:** Opportunity to report suspicious content to contribute to shared, human-moderated scam intelligence.
5. **Institutional Foundation:** Architecture prepared for future verified intelligence sharing with banks, MFS providers, and telecom operators.

## 6. Assessment Outcomes (Verdict Model)

SAJAG supports exactly **four** user-facing verdicts:

| Verdict | Meaning |
| :--- | :--- |
| **Likely scam** | Strong indicators suggest that the content is associated with fraudulent activity. |
| **Suspicious** | One or more concerning indicators require caution or further verification. |
| **No red flags found** | No significant indicators were identified in the available analysis. **This does not guarantee legitimacy.** |
| **Can't tell** | Available information is insufficient to reach a reliable conclusion. |

### Mandatory Verdict Rules
- **Never** use the word **"Safe"** as a verdict or imply that an item is guaranteed legitimate.
- Every assessment must communicate:
  1. The verdict
  2. Supporting evidence / indicators
  3. Important limitations
  4. Recommended next actions

## 7. Product Principles

1. **Accuracy, Transparency & User Protection First:** Prefer `"Can't tell"` or `"Suspicious"` over forcing an unreliable verdict.
2. **Bangla-First & Inclusive:** Native support for Bangla, Banglish, and English with readable typography across devices.
3. **Privacy by Default:** Never ask for OTPs, PINs, or passwords; minimise personal data; do not retain raw submitted content by default; redact identifiers before secondary use.
4. **Evidence Over Assumptions:** Verdicts must be grounded in deterministic rules, verified threat intelligence, and measurable ML signals—never invented by an LLM.
5. **Trustworthy & Calm UX:** Communicate digital safety clearly without intimidating or overly technical jargon.

## 8. Strategic Development Horizons

- **Horizon 1 — Consumer Verification MVP:** Bangla/Banglish/English message and URL checking, four-verdict transparent results, practical guidance, and moderated scam reporting.
- **Horizon 2 — Intelligence & Detection Maturity:** Expanded verified threat-intelligence repository, measurable baseline ML classifiers, multilingual transformer evaluation, and improved Banglish/Bangla nuance detection.
- **Horizon 3 — Institutional Ecosystem Integration:** Verified threat-intelligence feeds, APIs, and collaborative workflows with banks, MFS providers, and telecommunications operators.
