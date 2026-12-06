# SAJAG (সজাগ) — Data Acquisition & Consent Plan

**Date:** 2026-12-06  
**Constraint:** Do **not** begin large-scale scraping, participant collection, or production ingestion without explicit Project Owner approval.

---

## 1. Strategic Comparison of Acquisition Approaches

| Criterion | Option A: Public-Data-First | Option B: Consent-First | Option C: Hybrid (Recommended) |
| :--- | :---: | :---: | :---: |
| **Data Quality & BD Relevance** | Low–Moderate | **High** | **High** |
| **Banglish & Legitimate Coverage** | Moderate (open SMS corpora) | High (slow volume) | **High** |
| **Legal Feasibility (*PDPO 2025*)** | Moderate (verify NC licenses) | High (with explicit consent) | **High** (with clear license/consent separation) |
| **Speed & Cost** | Fast / Low cost | Slow / Moderate effort | **Balanced** |

### Recommended Strategy: **Option C (Hybrid)**
Combine: (1) **legally verified public datasets** (`bengali-sms-smishing-dataset`, official allowlists) for Stage 3–5 feasibility, (2) **strictly labelled synthetic data** for rule/UI/adversarial testing, and (3) a **consented, PII-redacted user & research collection programme** for real-world Banglish/legitimate evaluation.

---

## 2. Consent & Separation Architecture

- **Check Without Contributing:** Users **must** be able to check a suspicious message or URL on SAJAG **without** consenting to save it in any research/training dataset.
- **Separate Opt-In Consent:** Any secondary retention for research/model improvement requires an explicit, unchecked-by-default consent toggle, preceded by automated PII redaction.
- **Synthetic Data Rules:** Synthetic samples must be tagged `is_synthetic = true`, never presented as real scam incidents, and **excluded** from headline real-world evaluation metrics.
