# SAJAG (সজাগ) — Dataset Governance & Training Pipeline

**Date:** 2026-12-06

---

- **Strict Pipeline Separation:** `Raw Submissions (Transient)` → `Redacted Working Data (Consent-Gated)` → `Double-Annotated Corpus (Krippendorff's alpha)` → `Campaign-Split Train/Val` & `Frozen Gold Test Set` (plus isolated `Synthetic Adversarial Set`).
- **Consent & Legal Basis:** User reports are **never** auto-converted into training data; secondary training requires explicit `research_and_model_eval` opt-in (`consent_records`) and *Personal Data Protection Act, 2026 (Act No. 63 of 2026)* legal sign-off.
- **License Hygiene:** Isolate `CC BY-NC` academic datasets strictly to R&D; exclude from commercial Horizon 3 models.
