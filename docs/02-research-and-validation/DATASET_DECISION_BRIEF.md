# SAJAG (সজাগ) — Dataset & Data Strategy Decision Brief (Gate G0)

**Date:** 2026-12-06  
**Recommendation:** **CONDITIONAL GO**

---

## 1. Executive Summary

SAJAG has **sufficient open and synthetic data feasibility** to begin Stage 3–5 **preprocessing, PII-redaction, deterministic-rule, and baseline-pipeline engineering** (using `bengali-sms-smishing-dataset`, official BD brand/domain allowlists, and clearly tagged synthetic adversarial tests). However, SAJAG does **not** yet have a sufficient real-world, legally cleared evaluation dataset—especially for **legitimate Bangladesh MFS/bank SMS** and **informal Banglish lures**—to train production ML models or make public accuracy claims.

---

## 2. Recommended Initial Strategy: **Option C (Hybrid)**

1. **Feasibility Layer (Immediate, Non-Commercial R&D):** Verify licenses on `shariul-islam/bengali-sms-smishing-dataset` and `BanglaPhish-2026`; build official BD brand/domain allowlists (`bb.org.bd`, `bkash.com`, `nagad.com.bd`, `scamcheck.gov.bd`) and synthetic adversarial test cases.
2. **Consented Real-World Layer (Post-Legal Review):** Launch opt-in, PII-redacted user/research collection with strict separation between basic checking (no retention) and research contribution.
3. **Commercial Threat-Intel Boundary:** Keep non-commercial feeds (OpenPhish community, Google Safe Browsing) strictly out of any future commercial H3 offering; plan PhishTank / paid Web Risk / Spamhaus paths for H3.

---

## 3. Conditions for **CONDITIONAL GO**

1. **Legal Counsel Review (*PDPO 2025*):** Confirm consent wording, PII redaction standards, and Vercel/Neon cross-border hosting before collecting real user submissions.
2. **License Audit:** Confirm exact licenses on Hugging Face/GitHub datasets before ingesting into any repository.
3. **No Premature Performance Claims:** Do not publish model accuracy numbers until evaluated on a double-annotated, campaign-split real-world evaluation set containing adequate legitimate BD examples.
