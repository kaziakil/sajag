# SAJAG (সজাগ) — Staged Technical Development Strategy

**Date:** 2026-12-06

---

| Stage | Scope & Experiments | Dependencies | Acceptance Criteria | Approval Gate |
| :--- | :--- | :--- | :--- | :--- |
| **Stage A — Baseline Feasibility** | Unicode `NFC` + Banglish normaliser, PII redactor, deterministic rules, allowlists, template explanations | Stage 3 PRD & Schema (`Gate G1`) | Passes unit/adversarial tests; zero `"Safe"` labels; zero raw logging | **Gate G2/G3** |
| **Stage B — Lightweight ML** | TF-IDF char/word n-grams + Logistic Regression / Linear SVM in Python/scikit-learn | License-cleared + consented BD dataset (`DEC-018`) | Beats Stage A rules on campaign-split `frozen_test`; acceptable benign FPR | **Owner Review** |
| **Stage C — Multilingual Transformers** | Benchmark `XLM-RoBERTa-base` / `IndicBERTv2` (MIT) vs Stage B | Sufficient real-world Banglish/benign corpus + FastAPI host (`DEC-008`) | Measurably outperforms Stage B across Bangla & Banglish at acceptable latency/cost | **Owner Review** |
| **Stage D — Threat-Intel Integration** | Cached PhishTank + optional isolated URL fetcher + moderation queue | SSRF isolation & legal counsel review (`PDPO 2025`) | Passes SSRF penetration tests (`Gate G4`) | **Gate G4** |
| **Stage E — Controlled Pilot** | Live monitoring, human moderation SLA, rollback drills, false-positive review | `Gate G4` sign-off | Pilot metrics meet safety/comprehension bars | **Gate G5 (Launch)** |
