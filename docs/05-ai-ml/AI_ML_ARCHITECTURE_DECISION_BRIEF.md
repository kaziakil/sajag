# SAJAG (সজাগ) — AI/ML Architecture Decision Brief

**Date:** 2026-12-06  
**Prepared For:** Project Owner  
**Recommendation:** **CONDITIONAL GO**

---

## Summary & Unresolved Decisions Requiring Owner Approval

1. **Initial Baseline (`Phase A`):** Approve launching MVP with **deterministic rules + BD brand allowlists + cached PhishTank + template explanations** (zero LLM verdict generation, zero GPU/transformer infra in MVP).
2. **Classical ML (`Phase B`):** Approve deferring `scikit-learn` TF-IDF + LR/SVM until consented real-world Banglish and legitimate BD financial SMS reach evaluation sufficiency.
3. **Model & Feed Licensing:** Confirm `csebuetnlp/banglabert` (`CC BY-NC-SA 4.0`), `OpenPhish Community`, and `Google Safe Browsing` remain strictly excluded from any commercial Horizon 3 path; use MIT-licensed `XLM-R` / `IndicBERTv2` (Phase C) and commercial `Google Web Risk` (Phase E) if needed.
4. **External ML Host (`DEC-008`):** Approve selecting Cloud Run / Fly.io region-aligned container before Phase B begins.

**Recommendation:** **CONDITIONAL GO** — ready to implement **Phase A** deterministic detection once `Gate G1` is approved, while keeping ML promotion, live URL fetching, and commercial feeds gated on data sufficiency, legal review (*Act No. 63 of 2026*), and owner sign-off.
