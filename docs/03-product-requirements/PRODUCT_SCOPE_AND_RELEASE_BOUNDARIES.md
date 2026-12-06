# SAJAG (সজাগ) — Product Scope & Release Boundaries

**Date:** 2026-12-06

---

## 1. Must Have — MVP Release Blockers (Horizon 1)

- Responsive mobile-first homepage & navigation (Bangla default + English toggle)
- Text/message checker (Bangla, Banglish, English + documented limitations)
- Reputation-first static URL checker (with optional SSRF-isolated worker if approved)
- Zod boundary validation + in-memory OTP/PIN/PII redaction (`Cache-Control: no-store`)
- Stage A evidence-based detection pipeline (deterministic BD rules + official allowlists + cached PhishTank)
- Strict 4-verdict result interface (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`) with `reason_code` explanations, limitations, and action cards
- In-product user feedback (decision-change/confirmation north-star prompt)
- Consent-gated, PII-redacted scam report submission + admin/moderator review queue (Better Auth RBAC + MFA)
- Essential awareness & post-exposure recovery guidance (including official helplines `16247`, `16167`, `16236`, `999`, `scamcheck.gov.bd`)
- Bangla/English Privacy Policy, Terms of Service, Consent Notice & structured error/loading/empty states
- Basic privacy-safe analytics, Sentry (PII-scrubbed), and immutable admin audit logs

## 2. Should Have — Early Post-MVP (Phase 3 / Horizon 2)

- Limited verified threat-intelligence directory (verified phishing domains & scam patterns only—*candidate for Phase 3 MVP if owner approves*)
- Android PWA Web Share Target (`share_target` in manifest) for sharing SMS/text directly to SAJAG
- Baseline `scikit-learn` TF-IDF Banglish classifier (Stage B, once consented data is ready)
- Screenshot OCR & verified phone-number intelligence *(deferred per `DEC-015` until legal/PII/defamation controls clear)*
- Optional user accounts / saved check history *(only if validated demand justifies)*

## 3. Future Scope (Horizon 3)

- Institutional partner APIs, SDKs, and B2B dashboards (`PER-I1`)
- Automated intelligence feeds & cross-institutional campaign correlation
- Multilingual transformer models (`XLM-RoBERTa-base` / `IndicBERTv2`, MIT)
- Voice/call screening & family/guardian protection (requires telco/OS partnerships)

## 4. Explicitly Out of Scope (Never Claim or Build in Initial Product)

SAJAG will **not**: replace bank/MFS fraud systems; block calls or SMS; monitor messages silently in the background; monitor financial transactions; guarantee scam prevention; recover lost money; provide legal advice; claim to detect every scam; or automatically accuse unverified phone-number owners.
