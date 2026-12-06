# SAJAG (সজাগ) — Homepage Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `PUB-APP-02` |
| **Route** | `/` (`src/app/page.tsx`) |

---

## Eight-Section Homepage Architecture

1. **`HeroSection`:** Bangla-first headline, concise supporting copy, primary CTA (`/check/message`), and secondary CTA (`/check/url`).
2. **`QuickCheckSection`:** Two distinct entry cards (*Check a message* & *Check a link*) clearly tagged *"Backend Integration Pending (Next Stage)"*.
3. **`HowItWorksSection`:** 4-step approved verification flow.
4. **`VerdictExplanationSection`:** 4 approved verdict badges with icons + explicit **"No red flags found" does not mean "safe"** warning alert.
5. **`CommonScamsSection`:** 7 Bangladeshi scam tactic cards linking to `/learn` without portraying legitimate providers as fraudulent.
6. **`ReportAndPrivacySections`:** `ReportCallout` (4 mandatory disclosures) + `PrivacyTrustSection` (never submit OTP/PIN/passwords).
7. **`FinalCTASection`:** Primary checking CTA + secondary Awareness Centre CTA.
8. **`SiteFooter`:** Structured 4-column footer with Explore, About, Trust & Privacy, emergency helplines, and copyright.
