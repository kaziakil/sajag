# SAJAG (সজাগ) — AI & Detection Approach Comparison

**Date:** 2026-12-06  
**Note:** Scores below (`1–5`, higher = better) are **expert architectural estimates** based on documented model properties and SAJAG's data state—*not* empirical benchmark results.

---

## 1. Transformer Candidate Verification (Hugging Face)

| Model | Params | License | Commercial Use? | Bangla / Banglish Notes |
| :--- | :---: | :--- | :---: | :--- |
| **`csebuetnlp/banglabert`** | ~110M (Base) | **CC BY-NC-SA 4.0** | **No** (Non-commercial only) | Strong standard Bangla (requires `csebuetnlp/normalizer`); weak on unnormalised Banglish. |
| **`FacebookAI/xlm-roberta-base`** | ~270M | **MIT** | **Yes** | 100 languages incl. Bangla & English; needs fine-tuning for Banglish/MFS slang. |
| **`ai4bharat/IndicBERTv2-MLM-only`** | ~278M | **MIT** | **Yes** | 23 Indic languages + English; needs fine-tuning & GPU/container hosting. |

---

## 2. Weighted Comparison Matrix

*Weights prioritise early-stage feasibility (`Banglish suitability`, `Explainability`, `Low Data Req`, `Low Cost/Complexity`).*

| Criterion (Weight) | A. Rules Only | B. Traditional ML (TF-IDF + LR/SVM) | C. Transformers (`XLM-R` / `IndicBERTv2`) | D. LLMs (API) | E. Hybrid (Rules + Intel + ML) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Accuracy Potential (15%) | 3 | 4 | 5 | 4 | **5** |
| Low False-Positive Risk (15%) | 4 | 4 | 4 | 2 (hallucination) | **5** |
| Bangla & Banglish Suitability (15%) | 4 | 4 (char n-grams) | 4 | 4 | **5** |
| Explainability (15%) | 5 | 4 (feature weights) | 2 | 3 (ungrounded risk) | **5** |
| Low Data Requirement (15%) | 5 | 4 | 2 | 5 | **4** |
| Speed, Cost & Simplicity (15%) | 5 | 5 | 2 | 2 | **4** |
| Privacy Control (10%) | 5 | 5 | 5 (self-hosted) | 2 (3rd-party API) | **5** |
| **Weighted Estimate (/5.0)** | **4.45** | **4.25** | **3.35** | **3.15** | **4.70** |

### Recommendation
- **Stage A (Prototype / Alpha):** Start with **Approach A (Deterministic Rules + Verified Allowlists/Threat Intel)**—100% explainable, zero training-data dependency, sub-50ms latency.
- **Stage B (MVP / Beta):** Upgrade to **Approach E (Hybrid: Rules + Threat Intel + Lightweight `scikit-learn` TF-IDF Char/Word N-Gram Classifier)** once consented data supports it.
- **Stage C (Future):** Evaluate `XLM-RoBERTa-base` / `IndicBERTv2` (MIT) only if they measurably beat TF-IDF on a frozen real-world Banglish test set. **Do not use LLMs to decide verdicts.**
