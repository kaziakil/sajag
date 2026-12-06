# SAJAG (সজাগ) — ML Model Selection & Baseline Strategy

**Date:** 2026-12-06

---

## 1. Staged Model Progression

| Stage | Candidate Models | Justification & Licensing | Data Readiness |
| :--- | :--- | :--- | :--- |
| **Phase A (MVP Baseline)** | **Deterministic Rules + BD Allowlists** | 100% explainable, zero training-data blocker, <10ms | Ready now |
| **Phase B (Classical ML)** | **TF-IDF (word + 3–5 char n-grams) + Logistic Regression / Linear SVM** *(vs Naive Bayes baseline)* | Character n-grams handle Banglish spelling variance; fast CPU inference; inspectable feature weights | Requires consented BD benign + Banglish corpus |
| **Phase C (Transformers)** | **`FacebookAI/xlm-roberta-base`** (~270M, **MIT**) & **`ai4bharat/IndicBERTv2-MLM-only`** (~278M, **MIT**) | Commercially permissive; evaluate **only** if they beat Phase B on frozen real-world Banglish tests | Not yet ready; requires external FastAPI container |
| **R&D Only (Non-Commercial)** | **`csebuetnlp/banglabert`** (~110M, **CC BY-NC-SA 4.0**) | Strong standard Bangla benchmark, **prohibited in commercial H3** (`RSK-012`) | R&D benchmarking only |

## 2. Small-Data Guardrails
- Never claim production reliability from a few hundred samples or synthetic data alone.
- Keep synthetic adversarial examples strictly tagged (`is_synthetic = true`) and excluded from real-world evaluation metrics.
