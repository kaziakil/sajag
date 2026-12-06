# Partner and Use-Case Validation (Branch B — Preparatory) — SAJAG

- **Selected First-Pilot Candidate Use Case:** **Option 1 / Option 4 Hybrid — MFS Impersonation & Suspicious-Message Pre-Check for Authorised Support/Fraud-Awareness Workflows** (`POST /api/partner/v1/analyze/message` & `POST /api/partner/v1/analyze/url`).
- **Why Narrowest & Safest:** Reuses SAJAG's core Bangla/Banglish/English pipeline without requiring real-time core-banking transaction hooks, customer account PII, or automated fraud blocking.
- **Boundary:** SAJAG **assists** review workflows with structured 4-verdict evidence; it never replaces the institution's internal fraud-detection or security systems.
