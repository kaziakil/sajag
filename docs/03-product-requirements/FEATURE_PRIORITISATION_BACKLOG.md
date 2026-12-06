# SAJAG (সজাগ) — Feature Prioritisation Backlog

**Primary Framework:** **MoSCoW + Risk-Adjusted Value/Effort** (avoids false numerical precision where field validation is still pending).

| Feature ID | Feature | Segment | Value | Priority | Effort | Dependencies | Release Phase | Rationale & Status |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- |
| **F-01** | Bangla/Banglish/EN Message Checker (Stage A Rules + Allowlists) | Primary (`B & A`) | High | **Must** | Med | `FR-ANL-001..003` | Phase 2 | Core promise; zero training-data blocker (`Proposed`) |
| **F-02** | Reputation-First Static URL Checker | All MVP | High | **Must** | Med | `FR-URL-001` | Phase 2 | Stops phishing/APK links safely (`Proposed`) |
| **F-03** | 4-Verdict `reason_code` Explanation & Action Cards | All MVP | High | **Must** | Low–Med | `FR-ANL-003` | Phase 2 | Prevents `"Safe"` confusion (`Proposed`) |
| **F-04** | In-Memory OTP/PIN Redactor & Rate Limiter | All | Critical | **Must** | Low | `FR-ANL-002`, `FR-SEC-01` | Phase 1 | Mandatory privacy/abuse gate (`Proposed`) |
| **F-05** | Post-Scam Recovery & Official Helpline Guide | All | High | **Must** | Low | `FR-EDU-001` | Phase 2 | Addresses >91% delayed-reporting loss (`Proposed`) |
| **F-06** | Decision-Change Feedback Widget | All | High | **Must** | Low | `FR-ANL-004` | Phase 2 | Measures North-Star metric (`Proposed`) |
| **F-07** | Consent-Gated Reporting + Admin Moderation Queue | All / Mod | High | **Must / Should** | Med | `DEC-006`, `Gate B` legal | Phase 3 | Required for safe intelligence intake (`Proposed`) |
| **F-08** | Verified Domain/Pattern Intelligence Directory | `PER-P2`, `S1` | Med | **Should** | Med | `F-07`, Appeal SLA | Phase 3 / H2 | Owner confirmation needed (`PRD_DECISION_BRIEF`) |
| **F-09** | Android PWA Web Share Target | Mobile MFS | High *(Prov.)* | **Should** | Low | `HYP-001` | Phase 6 | Reduces 30s copy-paste friction (`Provisional`) |
| **F-10** | Baseline `scikit-learn` Banglish ML (Stage B) | All | High | **Should** | High | Consented BD corpus | Phase 6 | Beats rule limits once data ready (`Proposed`) |
| **F-11** | Screenshot OCR & Phone-Number Intel | All | Med–High | **Won't (MVP)** | High | `DEC-015`, Legal | Phase 6+ | Deferred (`scamcheck.gov.bd` overlap + defamation) |
| **F-12** | Institutional B2B API & Dashboard | `PER-I1` | High (H3) | **Won't (MVP)** | Very High | `Gate D` (BB v1.0) | Phase 7 (H3) | Deferred to Horizon 3 (`DEC-015`) |
