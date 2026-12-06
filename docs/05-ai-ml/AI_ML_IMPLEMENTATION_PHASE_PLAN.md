# SAJAG (সজাগ) — AI/ML Implementation Phase Plan

**Date:** 2026-12-06

---

| Phase | Scope | Dependencies & Acceptance Criteria | Gate |
| :--- | :--- | :--- | :---: |
| **Phase A — Initial Baseline (MVP)** | Normaliser, OTP/PIN redactor, deterministic BD rules, allowlists, 4-verdict engine, template explanations | `Gate G1` approval; passes unit/adversarial tests & benign BD SMS FPR check | **Gate G3 (Alpha)** |
| **Phase B — Classical ML** | Consented/license-cleared corpus + `scikit-learn` TF-IDF char/word n-grams + LR/SVM on external FastAPI | Legal sign-off (*Act No. 63*) + double-annotated `frozen_test`; beats Phase A on Banglish/recall | **Owner Approval** |
| **Phase C — Transformers** | Benchmark MIT-licensed `XLM-R` / `IndicBERTv2` vs Phase B | Sufficient real corpus + shadow evaluation | **Owner Approval** |
| **Phase D — Intel Expansion** | Automated PhishTank/verified-intel refresh, 90d expiration, optional isolated URL worker | SSRF pentest (`Gate G4`) | **Gate G4 / G5** |
| **Phase E — Institutional APIs (H3)** | Versioned partner feeds, commercial Web Risk / Spamhaus licenses, BB Framework v1.0 audit | Validated B2B demand + DPA/SLA | **Gate D** |
